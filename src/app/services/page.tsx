import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore our full range of beauty services including microblading, lip blushing, lash extensions, facials, waxing, and more at Ink and Aesthetics by Arti in Elko, NV.",
};

const serviceCategories = [
  {
    category: "Cosmetic Tattooing",
    description: "Semi-permanent beauty enhancements with precision artistry",
    services: [
      { name: "Microblading", price: "$350", duration: "2-3 hours", description: "Natural, hair-like strokes for perfectly defined brows." },
      { name: "Powder Brows", price: "$400", duration: "2-3 hours", description: "Soft, powdered finish for a filled-in brow look." },
      { name: "Combo Brows", price: "$450", duration: "3 hours", description: "Combination of microblading and powder for the ultimate brow." },
      { name: "Lip Blushing", price: "$400", duration: "2-3 hours", description: "Enhance your natural lip color with semi-permanent pigment." },
      { name: "Eyeliner Tattoo", price: "$300", duration: "1.5-2 hours", description: "Wake up with perfectly defined eyes every day." },
      { name: "Beauty Marks", price: "$100", duration: "30 min", description: "Perfectly placed cosmetic beauty marks." },
    ],
  },
  {
    category: "Lash Services",
    description: "Full, beautiful lashes tailored to your style",
    services: [
      { name: "Classic Full Set", price: "$150", duration: "2 hours", description: "One extension per natural lash for a natural look." },
      { name: "Volume Full Set", price: "$200", duration: "2.5 hours", description: "Multiple lightweight extensions for dramatic volume." },
      { name: "Mega Volume Set", price: "$250", duration: "3 hours", description: "Maximum fullness with ultra-fine extensions." },
      { name: "Lash Fill (2 weeks)", price: "$65", duration: "1 hour", description: "Maintain your lashes with regular fills." },
      { name: "Lash Fill (3 weeks)", price: "$85", duration: "1.5 hours", description: "Extended fill for lashes at the 3-week mark." },
      { name: "Lash Lift & Tint", price: "$85", duration: "1 hour", description: "Lift and darken your natural lashes." },
    ],
  },
  {
    category: "Facials & Skincare",
    description: "Rejuvenating treatments for glowing, healthy skin",
    services: [
      { name: "Signature Facial", price: "$85", duration: "1 hour", description: "Deep cleanse, exfoliation, and hydration facial." },
      { name: "Anti-Aging Facial", price: "$120", duration: "1.5 hours", description: "Target fine lines and wrinkles with premium serums." },
      { name: "Acne Treatment Facial", price: "$95", duration: "1 hour", description: "Clarifying treatment for acne-prone skin." },
      { name: "Chemical Peel", price: "$100", duration: "45 min", description: "Professional-grade peel for skin renewal." },
      { name: "Dermaplaning", price: "$75", duration: "45 min", description: "Remove dead skin and peach fuzz for smooth skin." },
      { name: "Microneedling", price: "$200", duration: "1 hour", description: "Collagen-stimulating treatment for skin rejuvenation." },
    ],
  },
  {
    category: "Waxing",
    description: "Smooth, long-lasting hair removal",
    services: [
      { name: "Full Face", price: "$45", duration: "30 min", description: "Complete facial waxing service." },
      { name: "Brow Wax & Shape", price: "$20", duration: "15 min", description: "Perfectly shaped brows with professional waxing." },
      { name: "Upper Lip", price: "$12", duration: "10 min", description: "Quick and clean upper lip wax." },
      { name: "Full Leg", price: "$65", duration: "45 min", description: "Smooth legs from hip to toe." },
      { name: "Brazilian", price: "$65", duration: "30 min", description: "Complete bikini area waxing." },
      { name: "Underarm", price: "$25", duration: "15 min", description: "Clean, smooth underarms." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">What We Offer</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            From cosmetic tattooing to skincare, every service is performed with the highest level of artistry and care.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {serviceCategories.map((cat, idx) => (
            <div key={cat.category} className={idx > 0 ? "mt-20" : ""}>
              <div className="mb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-2">{cat.category}</h2>
                <p className="text-foreground/60">{cat.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.services.map((s) => (
                  <div
                    key={s.name}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gold/10 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-charcoal">{s.name}</h3>
                      <span className="text-gold font-bold text-lg">{s.price}</span>
                    </div>
                    <p className="text-foreground/60 text-sm leading-relaxed mb-3">{s.description}</p>
                    <p className="text-foreground/40 text-xs">Duration: {s.duration}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-4">Ready to Book?</h2>
          <p className="text-foreground/60 mb-8">
            Not sure which service is right for you? Book a free consultation and we&apos;ll help you find the perfect treatment.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-gold hover:bg-gold-dark text-charcoal font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
          >
            Book Your Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
