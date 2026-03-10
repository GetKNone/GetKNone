"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Mail, Facebook, Send, CheckCircle } from "lucide-react";
import { services, serviceCategories } from "@/lib/services";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please call us instead.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-cream py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-3">
            Get in Touch
          </h1>
          <p className="text-muted max-w-lg mx-auto">
            Have a question or ready to book? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-xl p-8 shadow-sm text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-muted">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 sm:p-8 shadow-sm">
                <h2 className="font-display text-2xl text-foreground mb-6">
                  Send a Message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="text-sm text-muted block mb-1">First Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => updateField("firstName", e.target.value)}
                      placeholder="First name"
                      className="input-elegant"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted block mb-1">Last Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => updateField("lastName", e.target.value)}
                      placeholder="Last name"
                      className="input-elegant"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="text-sm text-muted block mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="your@email.com"
                      className="input-elegant"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted block mb-1">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="(555) 123-4567"
                      className="input-elegant"
                    />
                  </div>
                </div>
                <div className="mb-5">
                  <label className="text-sm text-muted block mb-1">Service Interest</label>
                  <select
                    value={formData.service}
                    onChange={(e) => updateField("service", e.target.value)}
                    className="input-elegant bg-transparent appearance-none cursor-pointer"
                  >
                    <option value="">Select a service (optional)</option>
                    {serviceCategories.map((cat) => (
                      <optgroup key={cat.id} label={cat.label}>
                        {services
                          .filter((s) => s.category === cat.id)
                          .map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name} — ${s.price}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div className="mb-6">
                  <label className="text-sm text-muted block mb-1">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="input-elegant resize-none"
                  />
                </div>

                {error && (
                  <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-rose w-full flex items-center justify-center gap-2 py-3 text-base disabled:opacity-50"
                >
                  <Send size={16} />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-display text-xl text-foreground mb-4">
                Contact Info
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-rose-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <a
                      href="https://maps.google.com/?q=946+Court+St+Elko+NV+89801"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted hover:text-rose-gold transition-colors"
                    >
                      946 Court St, Elko, NV 89801
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-rose-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a
                      href="tel:+17753971479"
                      className="text-sm text-muted hover:text-rose-gold transition-colors"
                    >
                      (775) 397-1479
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="text-rose-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a
                      href="mailto:artip81@yahoo.com"
                      className="text-sm text-muted hover:text-rose-gold transition-colors"
                    >
                      artip81@yahoo.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-rose-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Hours</p>
                    <div className="text-sm text-muted space-y-0.5">
                      <p>Tue – Fri: 9:30 AM – 5:30 PM</p>
                      <p>Sat: 11:00 AM – 3:00 PM</p>
                      <p>Sun – Mon: Closed</p>
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Facebook size={18} className="text-rose-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Social</p>
                    <a
                      href="https://www.facebook.com/elkobeauty/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted hover:text-rose-gold transition-colors"
                    >
                      Follow us on Facebook
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Map Embed */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.0!2d-115.7631!3d40.8326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s946+Court+St+Elko+NV+89801!5e0!3m2!1sen!2sus!4v1700000000000"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ink & Esthetics by Arti location"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
