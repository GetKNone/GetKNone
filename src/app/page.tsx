import Link from "next/link";
import { Star, Sparkles, Heart, Shield, ArrowRight } from "lucide-react";

const featuredServices = [
  {
    title: "Microblading",
    description: "Natural, hair-like strokes for perfectly shaped brows that last 1-2 years.",
    price: "From $350",
    icon: Sparkles,
  },
  {
    title: "Lip Blushing",
    description: "Enhance your natural lip color and shape with semi-permanent pigment.",
    price: "From $400",
    icon: Heart,
  },
  {
    title: "Lash Extensions",
    description: "Full, voluminous lashes customized to your eye shape and style preference.",
    price: "From $150",
    icon: Star,
  },
  {
    title: "Facials & Skincare",
    description: "Rejuvenating treatments tailored to your skin type for a radiant glow.",
    price: "From $85",
    icon: Shield,
  },
];

const reviews = [
  {
    name: "Sarah M.",
    text: "Arti is absolutely amazing! My microblading looks so natural. Best decision I ever made!",
    rating: 5,
  },
  {
    name: "Jessica L.",
    text: "The most relaxing experience. My lash extensions are perfect and Arti made me feel so comfortable.",
    rating: 5,
  },
  {
    name: "Maria K.",
    text: "I've been to many studios and Ink & Aesthetics is by far the best. Arti is a true artist!",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-charcoal overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/95 to-charcoal/80" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 animate-fade-in-up">
          <p className="text-gold tracking-[0.3em] uppercase text-sm mb-6">Welcome to</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            Ink <span className="text-gradient-gold">&</span> Aesthetics
          </h1>
          <p className="text-gold-light/80 text-xl md:text-2xl mb-2 tracking-wide">by Arti</p>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mt-6 mb-10 leading-relaxed">
            Where artistry meets beauty. Premium cosmetic tattooing and aesthetics services in Elko, Nevada.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="bg-gold hover:bg-gold-dark text-charcoal font-bold px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
            >
              Book Your Appointment
            </Link>
            <Link
              href="/services"
              className="border-2 border-gold/40 hover:border-gold text-gold font-semibold px-8 py-4 rounded-full text-lg transition-all hover:scale-105"
            >
              Explore Services
            </Link>
          </div>
          <div className="mt-12 flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-gold fill-gold" />
              ))}
            </div>
            <span className="text-white/60 text-sm ml-2">5.0 · 50+ Google Reviews</span>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Our Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">Artistry & Expertise</h2>
            <p className="text-foreground/60 mt-4 max-w-xl mx-auto">
              From brows to lashes, skin to lips — every service is performed with precision and care.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {featuredServices.map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gold/10"
              >
                <s.icon className="text-gold mb-4" size={32} />
                <h3 className="font-bold text-lg text-charcoal mb-2">{s.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-4">{s.description}</p>
                <p className="text-gold font-semibold text-sm">{s.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-gold hover:text-gold-dark font-semibold transition-colors"
            >
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Why Choose Us</p>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Beauty That Speaks for Itself
              </h2>
              <div className="space-y-6">
                {[
                  { title: "Certified Professional", desc: "Licensed and certified in cosmetic tattooing, aesthetics, and advanced beauty techniques." },
                  { title: "Personalized Approach", desc: "Every treatment is customized to enhance your unique features and match your style." },
                  { title: "Premium Products", desc: "We use only the highest quality, hypoallergenic pigments and professional-grade products." },
                  { title: "5-Star Experience", desc: "50+ five-star reviews from clients who trust us with their beauty transformations." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                      <Star size={18} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-charcoal mb-1">{item.title}</h3>
                      <p className="text-foreground/60 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-charcoal rounded-3xl p-12 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <p className="text-gold text-6xl font-bold mb-2">5.0</p>
                <div className="flex justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-white/60">Google Rating</p>
                <p className="text-gold-light/60 text-sm mt-1">50+ Verified Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gold/10"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-foreground/70 leading-relaxed mb-6 italic">&ldquo;{r.text}&rdquo;</p>
                <p className="font-semibold text-charcoal text-sm">{r.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-gold hover:text-gold-dark font-semibold transition-colors"
            >
              Read All Reviews <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-charcoal">
        <div className="max-w-3xl mx-auto text-center px-4">
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Ready?</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Your Beauty Journey Starts Here
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
            Book your consultation today and discover the perfect treatment plan for you.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-gold hover:bg-gold-dark text-charcoal font-bold px-10 py-4 rounded-full text-lg transition-all hover:scale-105"
          >
            Book Your Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
