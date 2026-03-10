import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, CreditCard, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Book your beauty appointment at Ink and Aesthetics by Arti. Easy online scheduling for all services.",
};

const services = [
  { category: "Cosmetic Tattooing", items: [
    { name: "Microblading", price: 350, duration: "2-3 hours" },
    { name: "Powder Brows", price: 400, duration: "2-3 hours" },
    { name: "Combo Brows", price: 450, duration: "3 hours" },
    { name: "Lip Blushing", price: 400, duration: "2-3 hours" },
    { name: "Eyeliner Tattoo", price: 300, duration: "1.5-2 hours" },
    { name: "Beauty Marks", price: 100, duration: "30 min" },
  ]},
  { category: "Lash Services", items: [
    { name: "Classic Full Set", price: 150, duration: "2 hours" },
    { name: "Volume Full Set", price: 200, duration: "2.5 hours" },
    { name: "Mega Volume Set", price: 250, duration: "3 hours" },
    { name: "Lash Fill (2 weeks)", price: 65, duration: "1 hour" },
    { name: "Lash Fill (3 weeks)", price: 85, duration: "1.5 hours" },
    { name: "Lash Lift & Tint", price: 85, duration: "1 hour" },
  ]},
  { category: "Facials & Skincare", items: [
    { name: "Signature Facial", price: 85, duration: "1 hour" },
    { name: "Anti-Aging Facial", price: 120, duration: "1.5 hours" },
    { name: "Acne Treatment", price: 95, duration: "1 hour" },
    { name: "Chemical Peel", price: 100, duration: "45 min" },
    { name: "Dermaplaning", price: 75, duration: "45 min" },
    { name: "Microneedling", price: 200, duration: "1 hour" },
  ]},
  { category: "Waxing", items: [
    { name: "Full Face", price: 45, duration: "30 min" },
    { name: "Brow Wax & Shape", price: 20, duration: "15 min" },
    { name: "Brazilian", price: 65, duration: "30 min" },
    { name: "Full Leg", price: 65, duration: "45 min" },
  ]},
];

const steps = [
  { icon: CheckCircle, title: "Choose Service", desc: "Select from our menu below" },
  { icon: Calendar, title: "Pick a Date", desc: "Choose your preferred date" },
  { icon: Clock, title: "Select Time", desc: "Pick an available time slot" },
  { icon: CreditCard, title: "Confirm & Pay", desc: "Secure your spot with a deposit" },
];

export default function BookingPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Schedule Your Visit</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Book an Appointment</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Select a service below and choose your preferred date and time.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12 bg-cream">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3 relative">
                  <s.icon size={20} className="text-gold" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gold text-charcoal text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-charcoal text-sm">{s.title}</h3>
                <p className="text-foreground/60 text-xs mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Selection */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal mb-8">Select a Service</h2>

          {services.map((cat) => (
            <div key={cat.category} className="mb-10">
              <h3 className="text-lg font-semibold text-charcoal mb-4 border-b border-gold/20 pb-2">
                {cat.category}
              </h3>
              <div className="space-y-3">
                {cat.items.map((item) => (
                  <label
                    key={item.name}
                    className="flex items-center justify-between bg-white rounded-xl p-5 border border-gold/10 hover:border-gold/30 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="radio"
                        name="service"
                        value={item.name}
                        className="w-4 h-4 accent-[#c8a97e]"
                      />
                      <div>
                        <span className="font-medium text-charcoal group-hover:text-gold transition-colors">
                          {item.name}
                        </span>
                        <span className="block text-foreground/40 text-xs mt-0.5">
                          Duration: {item.duration}
                        </span>
                      </div>
                    </div>
                    <span className="text-gold font-bold">${item.price}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          {/* Contact to book */}
          <div className="mt-12 bg-charcoal rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Ready to Book?</h3>
            <p className="text-white/60 mb-6 max-w-lg mx-auto">
              Online booking coming soon! For now, please call or text us to schedule your appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17753971479"
                className="bg-gold hover:bg-gold-dark text-charcoal font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
              >
                Call (775) 397-1479
              </a>
              <Link
                href="/contact"
                className="border-2 border-gold/40 hover:border-gold text-gold font-semibold px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
              >
                Send a Message
              </Link>
            </div>
          </div>

          {/* Policies */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gold/10">
              <h4 className="font-semibold text-charcoal mb-2 text-sm">Deposit Policy</h4>
              <p className="text-foreground/60 text-xs leading-relaxed">
                A non-refundable deposit is required to secure your appointment. The deposit amount varies by service and is applied to your total.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gold/10">
              <h4 className="font-semibold text-charcoal mb-2 text-sm">Cancellation Policy</h4>
              <p className="text-foreground/60 text-xs leading-relaxed">
                Please provide at least 48 hours notice for cancellations. Late cancellations or no-shows will forfeit the deposit.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gold/10">
              <h4 className="font-semibold text-charcoal mb-2 text-sm">What to Expect</h4>
              <p className="text-foreground/60 text-xs leading-relaxed">
                Arrive 10 minutes early for your first visit. Avoid caffeine and blood thinners before cosmetic tattooing appointments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
