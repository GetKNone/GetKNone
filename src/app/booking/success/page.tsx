import Link from "next/link";
import { CheckCircle, Calendar, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Confirmed",
  description: "Your appointment at Ink & Esthetics by Arti has been confirmed.",
};

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center py-16">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-500" />
        </div>

        <h1 className="font-display text-3xl md:text-4xl text-foreground mb-3">
          Booking Confirmed!
        </h1>
        <p className="text-muted mb-8 leading-relaxed">
          Thank you for booking with Ink & Esthetics by Arti. You&apos;ll
          receive a confirmation email shortly with your appointment details.
        </p>

        <div className="bg-white rounded-xl p-6 shadow-sm mb-8 text-left">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Calendar size={18} className="text-rose-gold" />
            What&apos;s Next
          </h3>
          <ul className="text-sm text-muted space-y-2">
            <li>Check your email for the confirmation and receipt</li>
            <li>Arrive 5-10 minutes before your appointment</li>
            <li>Avoid caffeine and blood thinners before cosmetic procedures</li>
            <li>Contact us if you need to reschedule (24hr notice required)</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-rose">
            Back to Home
          </Link>
          <a
            href="tel:+17753971479"
            className="btn-rose-outline flex items-center justify-center gap-2"
          >
            <Phone size={16} />
            Call Us
          </a>
        </div>
      </div>
    </div>
  );
}
