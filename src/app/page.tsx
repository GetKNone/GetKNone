import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Heart,
  Star,
  Sparkles,
  ShieldCheck,
  Gem,
  UserCheck,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Ink & Esthetics by Arti | Premium Beauty Studio in Elko, NV",
  description:
    "Luxury beauty services by Arti Patel — 19+ years of experience in microblading, lash extensions, skincare, and permanent makeup in Elko, Nevada.",
};

const stats = [
  { icon: Award, label: "Years Experience", value: "19+" },
  { icon: Heart, label: "Happy Clients", value: "500+" },
  { icon: Star, label: "Rating", value: "5.0" },
  { icon: Sparkles, label: "Treatments", value: "1000+" },
];

const services = [
  {
    title: "Permanent Makeup",
    description:
      "Microblading, lip blushing, and eyeliner tattoo for effortless everyday beauty.",
    price: "From $250",
    href: "/services#permanent-makeup",
  },
  {
    title: "Lash Services",
    description:
      "Classic, volume, and hybrid lash extensions customized to your eye shape.",
    price: "From $120",
    href: "/services#lashes",
  },
  {
    title: "Skincare",
    description:
      "Facials, chemical peels, and advanced treatments for radiant, healthy skin.",
    price: "From $75",
    href: "/services#skincare",
  },
  {
    title: "Brow Design",
    description:
      "Shaping, tinting, lamination, and threading for perfectly sculpted brows.",
    price: "From $30",
    href: "/services#brows",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Licensed Professional",
    description:
      "Fully licensed aesthetician with advanced certifications and ongoing education in the latest techniques.",
  },
  {
    icon: Gem,
    title: "Premium Products",
    description:
      "We use only top-tier, medical-grade products to ensure safe, beautiful, and long-lasting results.",
  },
  {
    icon: UserCheck,
    title: "Personalized Care",
    description:
      "Every treatment is tailored to your unique features, skin type, and personal aesthetic goals.",
  },
];

const testimonials = [
  {
    name: "Jessica M.",
    service: "Microblading",
    rating: 5,
    quote:
      "Arti completely transformed my brows. They look so natural — I wake up every morning feeling confident. Best decision I ever made!",
  },
  {
    name: "Sarah L.",
    service: "Lash Extensions",
    rating: 5,
    quote:
      "I've been going to Arti for over two years now. Her attention to detail is unmatched. My lashes always look stunning and feel so comfortable.",
  },
  {
    name: "Maria R.",
    service: "Lip Blushing",
    rating: 5,
    quote:
      "The lip blushing results exceeded my expectations. Arti took the time to find the perfect shade and shape. I couldn't be happier!",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-rose-gold text-rose-gold"
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-background">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-gold-pale/40 to-transparent" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-36">
          <p className="animate-fade-in-up font-script text-lg text-rose-gold md:text-xl">
            Beauty, Elevated
          </p>
          <h1 className="animate-fade-in-up mt-4 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Ink <span className="text-gradient-rose">&amp;</span> Esthetics
            <br />
            <span className="text-gradient-rose">by Arti</span>
          </h1>
          <p className="animate-fade-in-up mx-auto mt-6 max-w-xl text-base text-muted md:text-lg">
            Premium beauty services crafted with precision and care.
            Microblading, lash extensions, skincare, and permanent makeup
            — all in one luxury studio in Elko, Nevada.
          </p>
          <div className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://www.vagaro.com/inkandestheticsbyarti"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rose inline-flex items-center gap-2"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link href="/services" className="btn-rose-outline">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-rose-gold-light/50 bg-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 md:gap-8 md:py-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="mx-auto h-6 w-6 text-rose-gold" />
              <p className="mt-2 font-display text-2xl font-bold text-foreground md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="font-script text-lg text-rose-gold">What We Offer</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              From subtle enhancements to full transformations, each service is
              tailored to bring out your natural beauty.
            </p>
          </div>
          <div className="stagger-children mt-12 grid gap-6 sm:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="hover-lift group rounded-2xl border border-rose-gold-light/40 bg-white p-8 transition-colors"
              >
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-rose-gold">
                    {service.price}
                  </span>
                  <span className="hover-underline inline-flex items-center gap-1 text-sm font-medium text-foreground">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="font-script text-lg text-rose-gold">
              The Difference
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Why Choose Us
            </h2>
          </div>
          <div className="stagger-children mt-12 grid gap-8 md:grid-cols-3">
            {reasons.map((reason) => (
              <div key={reason.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-gold-pale">
                  <reason.icon className="h-6 w-6 text-rose-gold" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="font-script text-lg text-rose-gold">Kind Words</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              What Our Clients Say
            </h2>
          </div>
          <div className="stagger-children mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-2xl border border-rose-gold-light/40 bg-white p-8"
              >
                <StarRating count={testimonial.rating} />
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-rose-gold-light/30 pt-4">
                  <p className="font-display text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-rose-gold">
                    {testimonial.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-rose-gold-pale">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Ready for Your Transformation?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Book your appointment today and experience the artistry and care
            that over 500 clients trust.
          </p>
          <a
            href="https://www.vagaro.com/inkandestheticsbyarti"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-rose mt-8 inline-flex items-center gap-2"
          >
            Book Now
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
