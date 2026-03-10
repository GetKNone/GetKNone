import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-script text-2xl text-rose-gold mb-3">
              Ink & Esthetics
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Where artistry meets beauty. Premium cosmetic tattooing and
              esthetics services by Arti Patel in Elko, Nevada.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.facebook.com/elkobeauty/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-gold transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-gold transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "About Arti" },
                { href: "/services", label: "Services & Pricing" },
                { href: "/gallery", label: "Gallery" },
                { href: "/reviews", label: "Client Reviews" },
                { href: "/booking", label: "Book Appointment" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-rose-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                "Microblading",
                "Powder Brows",
                "Lip Blushing",
                "Lash Extensions",
                "Facials & Skincare",
                "Waxing Services",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-sm text-white/60 hover:text-rose-gold transition-colors duration-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact & Hours
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-rose-gold mt-0.5 flex-shrink-0" />
                <a
                  href="https://maps.google.com/?q=946+Court+St+Elko+NV+89801"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 hover:text-rose-gold transition-colors"
                >
                  946 Court St, Elko, NV 89801
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-rose-gold flex-shrink-0" />
                <a
                  href="tel:+17753971479"
                  className="text-sm text-white/60 hover:text-rose-gold transition-colors"
                >
                  (775) 397-1479
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-rose-gold flex-shrink-0" />
                <a
                  href="mailto:artip81@yahoo.com"
                  className="text-sm text-white/60 hover:text-rose-gold transition-colors"
                >
                  artip81@yahoo.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={16} className="text-rose-gold mt-0.5 flex-shrink-0" />
                <div className="text-sm text-white/60 space-y-0.5">
                  <p>Tue – Fri: 9:30 AM – 5:30 PM</p>
                  <p>Sat: 11:00 AM – 3:00 PM</p>
                  <p>Sun – Mon: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Ink & Esthetics by Arti. All
            rights reserved.
          </p>
          <a
            href="https://www.vagaro.com/inkandestheticsbyarti"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-rose-gold hover:text-rose-gold-light transition-colors"
          >
            Book on Vagaro &rarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
