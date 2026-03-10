import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Read what our clients say about their experience at Ink and Aesthetics by Arti. 5-star rated beauty studio in Elko, NV.",
};

const reviews = [
  { name: "Sarah M.", date: "2 weeks ago", service: "Microblading", rating: 5, text: "Arti is absolutely amazing! My microblading looks so natural. I was nervous at first but she made me feel so comfortable. The results exceeded my expectations. Best decision I ever made!" },
  { name: "Jessica L.", date: "1 month ago", service: "Lash Extensions", rating: 5, text: "The most relaxing experience ever! My lash extensions are perfect — exactly what I asked for. Arti is so talented and her studio is beautiful and clean. I'll never go anywhere else!" },
  { name: "Maria K.", date: "3 weeks ago", service: "Lip Blushing", rating: 5, text: "I've been to many studios and Ink & Aesthetics is by far the best. Arti is a true artist! My lip blushing looks so natural and even. She really takes her time to get it perfect." },
  { name: "Amanda R.", date: "2 months ago", service: "Facials", rating: 5, text: "Best facial I've ever had! My skin was glowing for weeks after. Arti really knows her stuff when it comes to skincare. The products she uses are top quality." },
  { name: "Nicole P.", date: "1 month ago", service: "Powder Brows", rating: 5, text: "My powder brows are everything! They look so natural and Arti matched the color perfectly to my skin tone. The whole experience was professional and comfortable." },
  { name: "Brittany S.", date: "1 week ago", service: "Lash Lift", rating: 5, text: "Love my lash lift! It's so nice to wake up with beautiful lashes every morning without any extensions. Arti did an amazing job and the results lasted so long." },
  { name: "Danielle F.", date: "3 months ago", service: "Microblading", rating: 5, text: "Arti transformed my brows! I had very sparse brows and now they look full and natural. She was so patient explaining the process and the aftercare. Highly recommend!" },
  { name: "Stephanie W.", date: "2 weeks ago", service: "Combo Brows", rating: 5, text: "Got combo brows done and I'm obsessed! The combination of microblading and shading is perfect. Arti is incredibly skilled and her attention to detail is unmatched." },
  { name: "Rachel T.", date: "1 month ago", service: "Chemical Peel", rating: 5, text: "Had a chemical peel done and my skin has never looked better. Arti explained everything thoroughly and made sure I was comfortable throughout. Will definitely be back!" },
  { name: "Kayla H.", date: "2 months ago", service: "Volume Lashes", rating: 5, text: "My volume lashes are gorgeous! Arti gave me exactly the look I wanted — full but still natural. She's so skilled at what she does. The studio is also super cute and welcoming." },
  { name: "Ashley D.", date: "3 weeks ago", service: "Microblading", rating: 5, text: "I can't stop looking at my brows! Arti did such an incredible job with my microblading. The shape is perfect for my face. I wish I had done this years ago!" },
  { name: "Lauren B.", date: "1 month ago", service: "Facials", rating: 5, text: "Arti gives the best facials in town! My skin always looks amazing after visiting her. She takes the time to understand my skin concerns and tailors the treatment perfectly." },
];

export default function ReviewsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Client Love</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Reviews</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from our amazing clients.
          </p>
          {/* Rating Summary */}
          <div className="mt-8 inline-flex items-center gap-4 bg-white/5 rounded-2xl px-8 py-4">
            <span className="text-gold text-5xl font-bold">5.0</span>
            <div className="text-left">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="text-white/60 text-sm mt-1">Based on 50+ Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gold/10 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-gold fill-gold" />
                    ))}
                  </div>
                  <span className="text-foreground/40 text-xs">{r.date}</span>
                </div>
                <p className="text-foreground/70 leading-relaxed mb-6 italic text-sm">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-charcoal text-sm">{r.name}</p>
                    <p className="text-gold text-xs">{r.service}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="text-gold font-bold text-sm">{r.name[0]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-4">
            Join Our Happy Clients
          </h2>
          <p className="text-foreground/60 mb-8">
            Experience the artistry and care that keeps our clients coming back.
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
