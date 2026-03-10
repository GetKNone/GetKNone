import type { Metadata } from "next";
import Link from "next/link";
import { Award, Heart, Users, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Arti, the artist behind Ink and Aesthetics. Learn about her journey, certifications, and passion for beauty in Elko, NV.",
};

const stats = [
  { icon: Users, value: "500+", label: "Happy Clients" },
  { icon: Award, value: "5+", label: "Years Experience" },
  { icon: Heart, value: "5.0", label: "Star Rating" },
  { icon: Clock, value: "1000+", label: "Treatments Done" },
];

const certifications = [
  "Licensed Aesthetician",
  "Certified Microblading Artist",
  "Certified in Lip Blushing & PMU",
  "Licensed Lash Extension Technician",
  "Advanced Skincare Certified",
  "Bloodborne Pathogen Certified",
  "First Aid & CPR Certified",
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Arti</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            The artist, the visionary, the beauty expert behind Ink & Aesthetics.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Photo placeholder */}
            <div className="bg-charcoal rounded-3xl aspect-[3/4] flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-gold text-5xl font-bold">A</span>
                </div>
                <p className="text-gold font-semibold text-lg">Arti</p>
                <p className="text-white/60 text-sm">Founder & Artist</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-charcoal mb-6">Passion Meets Precision</h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed">
                <p>
                  Welcome to Ink and Aesthetics! I&apos;m Arti, and beauty has been my passion for as long as I can remember. What started as a fascination with art and aesthetics grew into a career dedicated to helping people feel confident and beautiful in their own skin.
                </p>
                <p>
                  After years of training and earning multiple certifications in cosmetic tattooing, lash artistry, and advanced skincare, I opened Ink and Aesthetics in Elko, Nevada to bring premium beauty services to our community.
                </p>
                <p>
                  Every client who walks through my door is unique, and I believe their beauty treatments should be too. I take the time to understand your goals, your features, and your lifestyle to create results that enhance your natural beauty — not change who you are.
                </p>
                <p>
                  My studio is a space where you can relax, feel pampered, and leave feeling more confident than ever. Whether it&apos;s your first microblading session or your regular lash fill, I&apos;m dedicated to making every visit exceptional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.icon className="text-gold mx-auto mb-3" size={28} />
                <p className="text-3xl font-bold text-charcoal">{s.value}</p>
                <p className="text-foreground/60 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Qualifications</p>
            <h2 className="text-3xl font-bold text-charcoal">Certifications & Training</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gold/10"
              >
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <Award size={16} className="text-gold" />
                </div>
                <span className="text-charcoal font-medium text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Let&apos;s Create Something Beautiful
          </h2>
          <p className="text-white/60 mb-8">
            I&apos;d love to meet you and discuss how we can enhance your natural beauty.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-gold hover:bg-gold-dark text-charcoal font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
