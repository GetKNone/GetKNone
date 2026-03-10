import type { Metadata } from "next";
import { Star, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Client Reviews | Ink & Esthetics by Arti",
  description:
    "See what our clients are saying about Ink & Esthetics by Arti. 5-star rated beauty studio in Elko, NV specializing in microblading, lash extensions, and skincare.",
};

interface Review {
  name: string;
  service: string;
  quote: string;
  date: string;
}

const reviews: Review[] = [
  {
    name: "Sarah M.",
    service: "Microblading",
    quote:
      "Arti is absolutely amazing! My brows look so natural and perfectly shaped. She took the time to understand exactly what I wanted and the results exceeded my expectations. I get compliments every day!",
    date: "January 2025",
  },
  {
    name: "Jessica L.",
    service: "Lash Extensions",
    quote:
      "Best lash extensions I've ever had. They're so lightweight and natural-looking. Arti is incredibly skilled and made me feel comfortable the entire time. I won't go anywhere else!",
    date: "February 2025",
  },
  {
    name: "Maria K.",
    service: "Lip Blushing",
    quote:
      "I've been to many studios and Ink & Esthetics is by far the best. The lip blushing came out so beautiful — the perfect natural pink shade. Arti is a true artist.",
    date: "December 2024",
  },
  {
    name: "Amanda R.",
    service: "Facial",
    quote:
      "The signature facial was incredible. My skin was glowing for days afterward. The studio is so relaxing and Arti really knows skin. Already booked my next appointment!",
    date: "March 2025",
  },
  {
    name: "Nicole P.",
    service: "Powder Brows",
    quote:
      "Arti's powder brow technique is flawless. They look like I have perfect makeup on at all times. The healing process was exactly as she described and the results are stunning.",
    date: "November 2024",
  },
  {
    name: "Brittany S.",
    service: "Lash Lift",
    quote:
      "Love my lash lift! So natural looking and low maintenance. Arti was gentle and professional. The whole experience from booking to aftercare was seamless.",
    date: "January 2025",
  },
  {
    name: "Danielle F.",
    service: "Combo Brows",
    quote:
      "Got combo brows and I'm obsessed. The hair strokes in the front blend perfectly with the powder fill. Arti is meticulous and truly cares about getting it right.",
    date: "February 2025",
  },
  {
    name: "Stephanie W.",
    service: "Chemical Peel",
    quote:
      "My skin has never looked better after the chemical peel. Dark spots faded, texture improved, and my skin feels so smooth. Arti explained everything thoroughly and the results speak for themselves.",
    date: "October 2024",
  },
  {
    name: "Rachel T.",
    service: "Volume Lashes",
    quote:
      "The mega volume set is gorgeous. Full, dramatic, and still comfortable. Arti's attention to detail is unmatched. This is the best lash studio in Nevada, hands down.",
    date: "March 2025",
  },
  {
    name: "Kayla H.",
    service: "Microblading",
    quote:
      "Second time getting my brows done by Arti and they look even better than the first time. She remembered my preferences and refined the shape beautifully. A true professional!",
    date: "December 2024",
  },
  {
    name: "Ashley D.",
    service: "Facial",
    quote:
      "Best facial experience in Nevada. The products she uses are top-tier and she customized everything for my sensitive skin. Left feeling completely rejuvenated and pampered.",
    date: "January 2025",
  },
  {
    name: "Lauren B.",
    service: "Lip Blushing",
    quote:
      "My lip blushing turned out perfectly. Natural, even, and exactly the shade I wanted. Arti's consultations are thorough and she makes sure you're 100% happy before she starts.",
    date: "February 2025",
  },
];

function StarRating({ size = 16 }: { size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          className="text-rose-gold fill-rose-gold"
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4 animate-fade-in-up">
          <p className="text-rose-gold tracking-[0.2em] uppercase text-sm mb-3">
            Testimonials
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            Client Reviews
          </h1>

          {/* Rating Summary */}
          <div className="inline-flex flex-col items-center gap-3 bg-white/5 backdrop-blur-sm rounded-2xl px-8 py-5">
            <StarRating size={24} />
            <div>
              <span className="text-white text-2xl font-bold">5.0</span>
              <span className="text-white/60 ml-2">Rating</span>
            </div>
            <p className="text-white/50 text-sm">50+ Reviews on Google</p>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-rose-gold-light/20 p-6 hover-lift animate-fade-in-up"
              >
                {/* Stars */}
                <div className="mb-4">
                  <StarRating />
                </div>

                {/* Quote */}
                <p className="text-foreground/80 italic leading-relaxed mb-5">
                  &ldquo;{review.quote}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between pt-4 border-t border-rose-gold-light/20">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-rose-gold-pale flex items-center justify-center">
                      <span className="text-rose-gold font-bold text-sm">
                        {review.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {review.name}
                      </p>
                      <p className="text-muted text-xs">{review.date}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold tracking-wide uppercase text-rose-gold bg-rose-gold-pale px-3 py-1 rounded-full">
                    {review.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground mb-4">
            Love Your Experience?
          </h2>
          <p className="text-foreground/60 text-lg mb-8 max-w-xl mx-auto">
            Your feedback means the world to us. Share your experience and help
            others discover Ink &amp; Esthetics by Arti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://g.page/review"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rose inline-flex items-center gap-2 text-center"
            >
              Review on Google
              <ExternalLink size={16} />
            </a>
            <a
              href="https://www.yelp.com/biz/ink-and-esthetics-by-arti-elko-2"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rose-outline inline-flex items-center gap-2 text-center"
            >
              Review on Yelp
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
