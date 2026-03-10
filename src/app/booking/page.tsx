"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { services, serviceCategories, type Service } from "@/lib/services";
import { Calendar, Clock, User, CreditCard, ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";

type Step = "service" | "datetime" | "details" | "summary";

const steps: { key: Step; label: string; icon: React.ReactNode }[] = [
  { key: "service", label: "Service", icon: <Calendar size={18} /> },
  { key: "datetime", label: "Date & Time", icon: <Clock size={18} /> },
  { key: "details", label: "Your Details", icon: <User size={18} /> },
  { key: "summary", label: "Confirm & Pay", icon: <CreditCard size={18} /> },
];

function BookingFlow() {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState<Step>("service");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [closed, setClosed] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const serviceId = searchParams.get("service");
    if (serviceId) {
      const found = services.find((s) => s.id === serviceId);
      if (found) {
        setSelectedService(found);
        setSelectedCategory(found.category);
        setCurrentStep("datetime");
      }
    }
  }, [searchParams]);

  const fetchSlots = useCallback(async (date: string) => {
    setSlotsLoading(true);
    setClosed(false);
    try {
      const res = await fetch(`/api/available-slots?date=${date}`);
      const data = await res.json();
      setAvailableSlots(data.slots || []);
      setClosed(data.closed || false);
    } catch {
      setAvailableSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDate) {
      fetchSlots(selectedDate);
      setSelectedTime("");
    }
  }, [selectedDate, fetchSlots]);

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  const stepIndex = steps.findIndex((s) => s.key === currentStep);

  const handleCheckout = async () => {
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService!.id,
          serviceName: selectedService!.name,
          price: selectedService!.price,
          duration: selectedService!.duration,
          customerName,
          customerEmail,
          customerPhone,
          bookingDate: selectedDate,
          bookingTime: selectedTime,
          notes: notes || undefined,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Unable to process payment. Please try again or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  const maxDateStr = maxDate.toISOString().split("T")[0];

  return (
    <>
      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, i) => (
          <div key={step.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  i <= stepIndex
                    ? "bg-rose-gold text-white"
                    : "bg-gray-200 text-muted"
                }`}
              >
                {i < stepIndex ? <Check size={18} /> : step.icon}
              </div>
              <span
                className={`text-xs mt-2 hidden sm:block ${
                  i <= stepIndex ? "text-rose-gold font-medium" : "text-muted"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-2 transition-colors duration-300 ${
                  i < stepIndex ? "bg-rose-gold" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="animate-fade-in">
        {/* STEP 1: Service Selection */}
        {currentStep === "service" && (
          <div>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 -mx-1 px-1">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${
                  selectedCategory === "all"
                    ? "bg-rose-gold text-white"
                    : "border border-rose-gold-light text-foreground hover:border-rose-gold"
                }`}
              >
                All Services
              </button>
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? "bg-rose-gold text-white"
                      : "border border-rose-gold-light text-foreground hover:border-rose-gold"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => {
                    setSelectedService(service);
                    setCurrentStep("datetime");
                  }}
                  className={`text-left p-5 rounded-xl border-2 transition-all hover-lift ${
                    selectedService?.id === service.id
                      ? "border-rose-gold bg-rose-gold-pale/30"
                      : "border-gray-100 bg-white hover:border-rose-gold-light"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-rose-gold font-medium bg-rose-gold-pale/50 px-2 py-0.5 rounded-full">
                      {service.categoryLabel}
                    </span>
                    <span className="font-display text-lg text-foreground">
                      ${service.price}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted mb-2">
                    {service.description}
                  </p>
                  <span className="text-xs text-muted">{service.duration}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Date & Time */}
        {currentStep === "datetime" && (
          <div>
            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-sm mb-6">
              <h3 className="font-display text-xl mb-1">Select a Date</h3>
              <p className="text-sm text-muted mb-4">
                Open Tue–Fri 9:30 AM–5:30 PM, Sat 11 AM–3 PM
              </p>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={minDate}
                max={maxDateStr}
                className="w-full px-4 py-3 border border-rose-gold-light rounded-lg text-foreground focus:outline-none focus:border-rose-gold transition-colors text-base"
              />
            </div>

            {selectedDate && (
              <div className="bg-white rounded-xl p-5 sm:p-6 shadow-sm">
                <h3 className="font-display text-xl mb-4">Available Times</h3>
                {slotsLoading ? (
                  <div className="flex items-center gap-2 text-muted py-4">
                    <div className="w-4 h-4 border-2 border-rose-gold border-t-transparent rounded-full animate-spin" />
                    Loading available times...
                  </div>
                ) : closed ? (
                  <p className="text-muted py-4">
                    We&apos;re closed on this day. Please select another date.
                  </p>
                ) : availableSlots.length === 0 ? (
                  <p className="text-muted py-4">
                    No available slots for this date. Please try another day.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                          selectedTime === slot
                            ? "bg-rose-gold text-white"
                            : "bg-rose-gold-pale/30 text-foreground hover:bg-rose-gold-pale"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentStep("service")}
                className="flex items-center gap-2 text-muted hover:text-foreground transition-colors"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                onClick={() => setCurrentStep("details")}
                disabled={!selectedDate || !selectedTime}
                className="btn-rose flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Customer Details */}
        {currentStep === "details" && (
          <div>
            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-sm">
              <h3 className="font-display text-xl mb-6">Your Information</h3>
              <div className="space-y-5">
                <div>
                  <label className="text-sm text-muted block mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your full name"
                    className="input-elegant"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted block mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="input-elegant"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(555) 123-4567"
                    className="input-elegant"
                  />
                </div>
                <div>
                  <label className="text-sm text-muted block mb-1">Notes (optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requests or information..."
                    rows={3}
                    className="input-elegant resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentStep("datetime")}
                className="flex items-center gap-2 text-muted hover:text-foreground transition-colors"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                onClick={() => setCurrentStep("summary")}
                disabled={!customerName || !customerEmail || !customerPhone}
                className="btn-rose flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Review Booking <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Summary & Pay */}
        {currentStep === "summary" && selectedService && (
          <div>
            <div className="bg-white rounded-xl p-5 sm:p-6 shadow-sm">
              <h3 className="font-display text-xl mb-6">Booking Summary</h3>

              <div className="space-y-3">
                {[
                  { label: "Service", value: selectedService.name },
                  { label: "Duration", value: selectedService.duration },
                  {
                    label: "Date",
                    value: new Date(selectedDate + "T12:00:00").toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    }),
                  },
                  { label: "Time", value: selectedTime },
                  { label: "Name", value: customerName },
                  { label: "Email", value: customerEmail },
                  { label: "Phone", value: customerPhone },
                  ...(notes ? [{ label: "Notes", value: notes }] : []),
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between py-3 border-b border-gray-100"
                  >
                    <span className="text-muted text-sm">{item.label}</span>
                    <span className="text-sm font-medium text-right max-w-[60%]">
                      {item.value}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between py-4">
                  <span className="font-display text-lg">Total</span>
                  <span className="font-display text-2xl text-rose-gold">
                    ${selectedService.price}
                  </span>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div className="mt-6 space-y-3">
                <button
                  onClick={handleCheckout}
                  disabled={isSubmitting}
                  className="w-full btn-rose text-center py-3.5 text-base disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Processing..."
                    : `Pay & Book — $${selectedService.price}`}
                </button>
                <p className="text-xs text-muted text-center">
                  Secure payment powered by Stripe
                </p>
              </div>
            </div>

            <div className="mt-6 bg-cream rounded-xl p-5 text-sm text-muted space-y-2">
              <p>
                <strong className="text-foreground">Cancellation:</strong>{" "}
                24 hours notice required. Threading appointments require 3 hours notice.
              </p>
              <p>
                <strong className="text-foreground">Late arrival:</strong>{" "}
                Please arrive 5-10 minutes early.
              </p>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentStep("details")}
                className="flex items-center gap-2 text-muted hover:text-foreground transition-colors"
              >
                <ArrowLeft size={16} /> Back
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Alternative booking */}
      <div className="mt-12 text-center py-8 border-t border-gray-100">
        <p className="text-muted mb-2">Prefer to book by phone?</p>
        <a
          href="tel:+17753971479"
          className="inline-flex items-center gap-2 text-rose-gold hover:text-rose-gold-dark font-medium transition-colors"
        >
          <Phone size={16} />
          Call (775) 397-1479
        </a>
        <p className="text-sm text-muted mt-2">
          or{" "}
          <a
            href="https://www.vagaro.com/inkandestheticsbyarti"
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-gold hover:text-rose-gold-dark underline"
          >
            book on Vagaro
          </a>
        </p>
      </div>
    </>
  );
}

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-cream py-10 md:py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-3">
            Book Your Appointment
          </h1>
          <p className="text-muted max-w-lg mx-auto">
            Choose your service, pick a time, and confirm your booking
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <Suspense
          fallback={
            <div className="flex justify-center py-12">
              <div className="w-6 h-6 border-2 border-rose-gold border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
          <BookingFlow />
        </Suspense>
      </div>
    </div>
  );
}
