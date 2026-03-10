import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getServiceRoleClient } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      serviceId,
      serviceName,
      price,
      duration,
      customerName,
      customerEmail,
      customerPhone,
      bookingDate,
      bookingTime,
      notes,
    } = body;

    if (
      !serviceId ||
      !serviceName ||
      !price ||
      !duration ||
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !bookingDate ||
      !bookingTime
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const unitAmount = Math.round(price * 100);

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: serviceName,
              description: `Duration: ${duration}`,
            },
            unit_amount: unitAmount,
          },
          quantity: 1,
        },
      ],
      metadata: {
        serviceId,
        customerName,
        customerEmail,
        customerPhone,
        bookingDate,
        bookingTime,
        notes: notes || "",
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/booking/cancel`,
    });

    const supabase = getServiceRoleClient();

    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .insert({
        service_id: serviceId,
        service_name: serviceName,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        booking_date: bookingDate,
        booking_time: bookingTime,
        status: "pending",
        stripe_session_id: session.id,
        amount_paid: unitAmount,
        notes: notes || null,
      })
      .select("id")
      .single();

    if (bookingError) {
      console.error("Supabase booking insert error:", bookingError);
      return NextResponse.json(
        { error: "Failed to create booking record" },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: session.url, bookingId: booking.id });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
