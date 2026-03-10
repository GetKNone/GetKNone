import Link from "next/link";
import { XCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Cancelled",
  description: "Your booking was not completed.",
};

export default function BookingCancelPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center py-16">
        <div className="w-20 h-20 bg-rose-gold-pale rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle size={40} className="text-rose-gold" />
        </div>

        <h1 className="font-display text-3xl md:text-4xl text-foreground mb-3">
          Payment Cancelled
        </h1>
        <p className="text-muted mb-8 leading-relaxed">
          Your booking was not completed. No charges were made. You can try
          again or reach out to us directly.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/booking" className="btn-rose">
            Try Again
          </Link>
          <a
            href="tel:+17753971479"
            className="btn-rose-outline flex items-center justify-center gap-2"
          >
            <Phone size={16} />
            Call Instead
          </a>
        </div>
      </div>
    </div>
  );
}
