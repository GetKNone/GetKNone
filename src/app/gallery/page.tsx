"use client";

import { useState } from "react";
import { Camera, ExternalLink, Facebook } from "lucide-react";
import Link from "next/link";

const categories = [
  { id: "all", label: "All" },
  { id: "brows", label: "Brows" },
  { id: "lips", label: "Lips" },
  { id: "lashes", label: "Lashes" },
  { id: "facials", label: "Facials" },
];

const galleryItems = [
  { id: 1, category: "brows", title: "Microblading", description: "Natural hair-stroke brows", color: "from-rose-gold/20 to-rose-gold-pale" },
  { id: 2, category: "brows", title: "Powder Brows", description: "Soft powdered finish", color: "from-rose-gold-light/30 to-cream" },
  { id: 3, category: "lips", title: "Lip Blushing", description: "Natural rosy lip tint", color: "from-rose-gold/30 to-rose-gold-pale/50" },
  { id: 4, category: "lashes", title: "Volume Lashes", description: "Full and dramatic lash set", color: "from-charcoal/10 to-rose-gold-pale/30" },
  { id: 5, category: "brows", title: "Combo Brows", description: "Microblading + powder fill", color: "from-rose-gold-pale to-cream" },
  { id: 6, category: "lashes", title: "Classic Lashes", description: "Natural lash extensions", color: "from-rose-gold-light/20 to-background" },
  { id: 7, category: "facials", title: "Signature Facial", description: "Glowing, refreshed skin", color: "from-cream to-rose-gold-pale/30" },
  { id: 8, category: "brows", title: "Ombre Brows", description: "Gradient brow effect", color: "from-rose-gold/25 to-rose-gold-light/40" },
  { id: 9, category: "lips", title: "Full Lip Color", description: "Bold, defined lip enhancement", color: "from-rose-gold/35 to-rose-gold-pale" },
  { id: 10, category: "facials", title: "Chemical Peel", description: "Renewed, radiant skin", color: "from-rose-gold-pale/40 to-cream" },
  { id: 11, category: "lashes", title: "Lash Lift", description: "Natural curl and volume", color: "from-charcoal/5 to-rose-gold-light/20" },
  { id: 12, category: "brows", title: "Brow Transformation", description: "Before & after magic", color: "from-rose-gold/15 to-rose-gold-pale/60" },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-cream py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-3">
            Our Work
          </h1>
          <p className="text-muted max-w-lg mx-auto">
            Browse our portfolio of transformations and beautiful results
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10 md:py-14">
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm transition-all ${
                activeFilter === cat.id
                  ? "bg-rose-gold text-white"
                  : "border border-rose-gold-light text-foreground hover:border-rose-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-xl overflow-hidden bg-gradient-to-br ${item.color} hover-lift cursor-pointer"
            >
              {/* Gradient placeholder */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.color}`}
              />

              {/* Decorative icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <Camera size={48} className="text-rose-gold" />
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/60 transition-all duration-300 flex items-end">
                <div className="p-3 sm:p-4 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium text-sm">
                    {item.title}
                  </p>
                  <p className="text-white/70 text-xs">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Real photos CTA */}
        <div className="mt-12 bg-rose-gold-pale/30 rounded-xl p-6 sm:p-8 text-center">
          <Camera size={32} className="text-rose-gold mx-auto mb-3" />
          <h3 className="font-display text-xl md:text-2xl text-foreground mb-2">
            See More of Our Work
          </h3>
          <p className="text-muted mb-5 max-w-md mx-auto text-sm">
            Visit our social media for the latest before & after photos, client
            transformations, and behind-the-scenes content.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://www.facebook.com/elkobeauty/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rose inline-flex items-center justify-center gap-2"
            >
              <Facebook size={16} />
              View on Facebook
            </a>
            <a
              href="https://www.yelp.com/biz/ink-and-esthetics-by-arti-elko-2"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rose-outline inline-flex items-center justify-center gap-2"
            >
              <ExternalLink size={16} />
              See Yelp Photos
            </a>
          </div>
        </div>

        {/* Book CTA */}
        <div className="mt-8 text-center">
          <p className="text-muted mb-3">Love what you see?</p>
          <Link href="/booking" className="btn-rose inline-block">
            Book Your Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
