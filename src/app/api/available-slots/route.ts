import { NextRequest, NextResponse } from "next/server";
import { getDay, format, parse } from "date-fns";
import { getServiceRoleClient } from "@/lib/supabase";

interface BusinessHours {
  open: string;
  close: string;
}

const BUSINESS_HOURS: Record<number, BusinessHours | null> = {
  0: null, // Sunday - Closed
  1: null, // Monday - Closed
  2: { open: "09:30", close: "17:30" }, // Tuesday
  3: { open: "09:30", close: "17:30" }, // Wednesday
  4: { open: "09:30", close: "17:30" }, // Thursday
  5: { open: "09:30", close: "17:30" }, // Friday
  6: { open: "11:00", close: "15:00" }, // Saturday
};

function generateSlots(open: string, close: string): string[] {
  const slots: string[] = [];
  const openDate = parse(open, "HH:mm", new Date());
  const closeDate = parse(close, "HH:mm", new Date());

  let current = openDate;
  while (current < closeDate) {
    slots.push(format(current, "HH:mm"));
    current = new Date(current.getTime() + 30 * 60 * 1000);
  }

  return slots;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");

    if (!date) {
      return NextResponse.json(
        { error: "Missing required query parameter: date (YYYY-MM-DD)" },
        { status: 400 }
      );
    }

    const parsedDate = parse(date, "yyyy-MM-dd", new Date());
    const dayOfWeek = getDay(parsedDate);
    const hours = BUSINESS_HOURS[dayOfWeek];

    if (!hours) {
      return NextResponse.json({ slots: [], closed: true });
    }

    const allSlots = generateSlots(hours.open, hours.close);

    const supabase = getServiceRoleClient();

    const { data: existingBookings, error } = await supabase
      .from("bookings")
      .select("booking_time")
      .eq("booking_date", date)
      .in("status", ["pending", "confirmed"]);

    if (error) {
      console.error("Error fetching bookings:", error);
      return NextResponse.json(
        { error: "Failed to fetch existing bookings" },
        { status: 500 }
      );
    }

    const bookedTimes = new Set(
      existingBookings?.map((b) => b.booking_time) ?? []
    );

    const availableSlots = allSlots.filter((slot) => !bookedTimes.has(slot));

    return NextResponse.json({ slots: availableSlots, closed: false });
  } catch (error) {
    console.error("Available slots error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
