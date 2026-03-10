import type { Metadata } from "next";
import { MapPin, Phone, Clock, Mail, Instagram, Facebook } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ink and Aesthetics by Arti. Visit us at 946 Court St, Elko, NV 89801 or call (775) 397-1479.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-gold tracking-[0.2em] uppercase text-sm mb-3">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            We&apos;d love to hear from you. Reach out to book an appointment or ask any questions.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-charcoal mb-8">Visit Our Studio</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Address</h3>
                    <p className="text-foreground/60">946 Court St<br />Elko, NV 89801</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Phone</h3>
                    <a href="tel:+17753971479" className="text-gold hover:text-gold-dark transition-colors">
                      (775) 397-1479
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Email</h3>
                    <a href="mailto:info@inkandaesthetics.com" className="text-gold hover:text-gold-dark transition-colors">
                      info@inkandaesthetics.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Hours</h3>
                    <div className="text-foreground/60 text-sm space-y-1">
                      <p>Monday – Friday: 9:00 AM – 6:00 PM</p>
                      <p>Saturday: 9:00 AM – 6:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="font-semibold text-charcoal mb-3">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-colors"
                  >
                    <Instagram size={20} className="text-gold" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-colors"
                  >
                    <Facebook size={20} className="text-gold" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gold/10">
              <h2 className="text-2xl font-bold text-charcoal mb-6">Send a Message</h2>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-charcoal mb-1.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="w-full px-4 py-3 rounded-xl border border-gold/20 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 text-sm"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-charcoal mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="w-full px-4 py-3 rounded-xl border border-gold/20 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 text-sm"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 text-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 text-sm"
                    placeholder="(775) 000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-charcoal mb-1.5">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 text-sm text-foreground/60"
                  >
                    <option value="">Select a service</option>
                    <option value="microblading">Microblading</option>
                    <option value="lip-blushing">Lip Blushing</option>
                    <option value="lash-extensions">Lash Extensions</option>
                    <option value="facials">Facials & Skincare</option>
                    <option value="waxing">Waxing</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gold/20 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 text-sm resize-none"
                    placeholder="Tell us about what you're looking for..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-charcoal font-bold py-3 rounded-full text-sm transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-16 bg-charcoal rounded-2xl h-80 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-gold mx-auto mb-3" />
              <p className="text-white font-semibold">946 Court St, Elko, NV 89801</p>
              <a
                href="https://maps.google.com/?q=946+Court+St+Elko+NV+89801"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-gold-light text-sm mt-2 inline-block"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
