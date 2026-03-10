import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse our portfolio of cosmetic tattooing, lash extensions, facials, and beauty transformations at Ink and Aesthetics by Arti.",
};

const categories = ["All", "Microblading", "Lip Blushing", "Lashes", "Facials"];

const galleryItems = [
  { title: "Natural Microblading", category: "Microblading", description: "Subtle hair-like strokes for a natural brow enhancement" },
  { title: "Bold Powder Brows", category: "Microblading", description: "Defined, filled look with soft powder technique" },
  { title: "Combo Brow Transformation", category: "Microblading", description: "Before and after combo brow treatment" },
  { title: "Rose Lip Blush", category: "Lip Blushing", description: "Soft rose-toned lip enhancement" },
  { title: "Natural Lip Enhancement", category: "Lip Blushing", description: "Subtle color correction and definition" },
  { title: "Classic Lash Set", category: "Lashes", description: "Natural-looking classic full set" },
  { title: "Volume Lash Drama", category: "Lashes", description: "Full volume set for a dramatic look" },
  { title: "Mega Volume Set", category: "Lashes", description: "Ultra-glamorous mega volume lashes" },
  { title: "Hydrating Facial Glow", category: "Facials", description: "Post-facial glow and rejuvenation" },
  { title: "Brow Arch Perfection", category: "Microblading", description: "Perfectly shaped and filled brows" },
  { title: "Berry Lip Blush", category: "Lip Blushing", description: "Deep berry-toned lip color enhancement" },
  { title: "Lash Lift Results", category: "Lashes", description: "Natural lash lift and tint results" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Our Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Gallery</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            See the artistry behind every transformation. Real results from real clients.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-cream sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 flex gap-3 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                cat === "All"
                  ? "bg-gold text-charcoal"
                  : "bg-white text-foreground/60 hover:text-gold border border-gold/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-charcoal rounded-2xl overflow-hidden aspect-[4/5] flex items-end"
              >
                {/* Placeholder gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/80 to-gold/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-gold/30 text-6xl font-bold">{idx + 1}</span>
                </div>
                {/* Overlay */}
                <div className="relative z-10 w-full p-6 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-transparent">
                  <span className="text-gold text-xs tracking-wider uppercase">{item.category}</span>
                  <h3 className="text-white font-bold mt-1">{item.title}</h3>
                  <p className="text-white/60 text-sm mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Love What You See?</h2>
          <p className="text-white/60 mb-8">
            Book your appointment today and let us create your own stunning transformation.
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
