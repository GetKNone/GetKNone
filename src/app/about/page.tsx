import type { Metadata } from "next";
import {
  CheckCircle,
  Award,
  Heart,
  Sparkles,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Arti | Ink & Esthetics by Arti",
  description:
    "Meet Arti Patel — a licensed aesthetician with 19+ years of experience in microblading, lash extensions, skincare, and permanent makeup in Elko, Nevada.",
};

const stats = [
  { icon: Award, value: "19+", label: "Years Experience" },
  { icon: Heart, value: "500+", label: "Happy Clients" },
  { icon: Sparkles, value: "1000+", label: "Treatments" },
  { icon: BadgeCheck, value: "7", label: "Certifications" },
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
      {/* Hero Banner */}
      <section className="relative bg-background">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-gold-pale/40 to-transparent" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-32">
          <p className="animate-fade-in-up font-script text-lg text-rose-gold md:text-xl">
            The Artist Behind the Studio
          </p>
          <h1 className="animate-fade-in-up mt-4 font-display text-4xl font-bold text-foreground sm:text-5xl md:text-6xl">
            Meet <span className="text-gradient-rose">Arti</span>
          </h1>
          <p className="animate-fade-in-up mx-auto mt-6 max-w-lg text-muted md:text-lg">
            Passionate aesthetician, licensed professional, and dedicated artist
            with nearly two decades of experience transforming beauty.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            {/* Decorative Placeholder */}
            <div className="animate-fade-in-up mx-auto w-full max-w-md md:mx-0">
              <div className="relative aspect-[4/5] w-full rounded-2xl border-2 border-rose-gold-light bg-rose-gold-pale">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <span className="font-script text-3xl text-rose-gold-dark md:text-4xl">
                    Arti
                  </span>
                  <span className="mt-2 text-sm uppercase tracking-widest text-rose-gold-dark/70">
                    Est. 2007
                  </span>
                </div>
                <div className="absolute -right-3 -top-3 h-20 w-20 rounded-full border-2 border-rose-gold-light bg-white" />
                <div className="absolute -bottom-3 -left-3 h-16 w-16 rounded-full border-2 border-rose-gold-light bg-white" />
              </div>
            </div>

            {/* Story Text */}
            <div className="animate-fade-in-up">
              <p className="font-script text-lg text-rose-gold">My Story</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
                A Passion for Beauty
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted">
                <p>
                  With over 19 years of dedicated experience in the beauty
                  industry, I&apos;ve built my career on one simple belief:
                  everyone deserves to feel confident and beautiful in their own
                  skin.
                </p>
                <p>
                  My journey began with training at the prestigious{" "}
                  <span className="font-medium text-foreground">
                    AM Beauty Institute
                  </span>
                  , where I discovered my passion for the artistry behind
                  aesthetics. Since then, I&apos;ve continued to refine my
                  skills through advanced certifications in microblading,
                  permanent makeup, lash extensions, and skincare.
                </p>
                <p>
                  At{" "}
                  <span className="font-medium text-foreground">
                    Ink &amp; Esthetics
                  </span>
                  , every service is a personal experience. I take the time to
                  understand your unique features, preferences, and goals — so
                  the results always look and feel authentically{" "}
                  <em>you</em>.
                </p>
                <p>
                  Whether you&apos;re here for a subtle enhancement or a full
                  transformation, I&apos;m honored to be part of your beauty
                  journey.
                </p>
              </div>
              <a
                href="https://www.vagaro.com/inkandestheticsbyarti"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-rose mt-8 inline-flex items-center gap-2"
              >
                Book with Arti
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-rose-gold-light/50 bg-cream">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-6 py-12 md:grid-cols-4 md:gap-8 md:py-16">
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

      {/* Certifications */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="font-script text-lg text-rose-gold">Credentials</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
              Certifications &amp; Training
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              Your safety and satisfaction are my top priorities. I maintain the
              highest standards through continuous education and certification.
            </p>
          </div>
          <div className="stagger-children mt-12 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-4 rounded-xl border border-rose-gold-light/40 bg-white p-5 transition-colors hover:border-rose-gold-light"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-gold-pale">
                  <CheckCircle className="h-5 w-5 text-rose-gold" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-rose-gold-pale">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Let&apos;s Create Something Beautiful
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Ready to experience the difference that 19 years of artistry and
            dedication can make? Book your appointment today.
          </p>
          <a
            href="https://www.vagaro.com/inkandestheticsbyarti"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-rose mt-8 inline-flex items-center gap-2"
          >
            Book with Arti
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
