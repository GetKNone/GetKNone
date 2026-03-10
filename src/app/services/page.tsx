"use client";

import { useState } from "react";
import Link from "next/link";
import { services, serviceCategories, type Service } from "@/lib/services";
import { Clock, Phone } from "lucide-react";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4 animate-fade-in-up">
          <p className="text-rose-gold tracking-[0.2em] uppercase text-sm mb-3">
            What We Offer
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Services &amp; Pricing
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto">
            From cosmetic tattooing to lash artistry and skincare — premium
            beauty services tailored to enhance your natural beauty.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-rose-gold-light py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
            <button
              onClick={() => setActiveCategory("all")}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-rose-gold text-white shadow-md"
                  : "btn-rose-outline"
              }`}
            >
              All
            </button>
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-rose-gold text-white shadow-md"
                    : "btn-rose-outline"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          {filteredServices.length === 0 && (
            <p className="text-center text-muted py-16 text-lg">
              No services found in this category.
            </p>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground mb-4">
            Not Sure Which Service Is Right for You?
          </h2>
          <p className="text-foreground/60 text-lg mb-8 max-w-xl mx-auto">
            Every face is unique. Contact us for a free consultation and
            we&apos;ll help you find the perfect treatment plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="tel:+17758401025"
              className="btn-rose inline-flex items-center gap-2 text-center"
            >
              <Phone size={18} />
              Call (775) 840-1025
            </a>
            <Link
              href="/contact"
              className="btn-rose-outline inline-block text-center"
            >
              Send a Message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="hover-lift animate-fade-in-up bg-white rounded-xl shadow-sm border border-rose-gold-light/20 p-6 flex flex-col">
      {/* Category Badge */}
      <span className="inline-block self-start text-xs font-semibold tracking-wide uppercase text-rose-gold bg-rose-gold-pale px-3 py-1 rounded-full mb-4">
        {service.categoryLabel}
      </span>

      {/* Service Name */}
      <h3 className="font-display text-xl font-bold text-foreground mb-2">
        {service.name}
      </h3>

      {/* Duration */}
      <div className="flex items-center gap-1.5 text-muted text-sm mb-3">
        <Clock size={14} />
        <span>{service.duration}</span>
      </div>

      {/* Description */}
      <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-grow">
        {service.description}
      </p>

      {/* Price + CTA */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-rose-gold-light/20">
        <span className="text-2xl font-bold text-foreground">
          ${service.price}
        </span>
        <Link
          href={`/booking?service=${service.id}`}
          className="btn-rose-outline text-sm"
        >
          Book This Service
        </Link>
      </div>
    </div>
  );
}
