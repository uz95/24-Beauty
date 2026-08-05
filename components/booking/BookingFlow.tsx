"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock, MessageCircle } from "lucide-react";
import { homeServices } from "@/data/services";
import { dubaiAreas, emirates } from "@/data/locations";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const DEPOSIT_AED = 100;

const timeOptions = [
  "10:00 AM",
  "12:00 PM",
  "2:00 PM",
  "4:00 PM",
  "7:00 PM",
  "9:00 PM",
  "10:00 PM",
  "Late night (after midnight)",
];

const stepLabels = ["Service", "Details", "Review & Deposit"];

export function BookingFlow() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service") ?? searchParams.get("package") ?? "";
  const cancelled = searchParams.get("cancelled") === "1";

  const initialService = useMemo(() => {
    const match = homeServices.find(
      (item) => item.name.toLowerCase() === preselected.toLowerCase(),
    );
    return match?.name ?? homeServices[0]?.name ?? "Hair";
  }, [preselected]);

  const [step, setStep] = useState(1);
  const [service, setService] = useState(initialService);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState(searchParams.get("area") ?? "Dubai Marina");
  const [locationType, setLocationType] = useState("Home");
  const [date, setDate] = useState(searchParams.get("date") ?? "");
  const [time, setTime] = useState("7:00 PM");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [notConfigured, setNotConfigured] = useState(false);

  const selectedService = homeServices.find((item) => item.name === service);
  const areaOptions = useMemo(() => [...dubaiAreas, ...emirates], []);

  function nextFromDetails() {
    if (!name.trim() || !phone.trim() || !date) {
      setError("Please add your name, phone number and preferred date.");
      return;
    }
    setError("");
    setStep(3);
  }

  async function payDeposit() {
    setPaying(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, area, locationType, date, time, name, phone, notes }),
      });
      const data = (await response.json()) as { redirect_url?: string; error?: string };
      if (response.status === 503) {
        setNotConfigured(true);
        return;
      }
      if (!response.ok || !data.redirect_url) {
        setError("Payment could not be started. Please try again or book via WhatsApp.");
        return;
      }
      window.location.assign(data.redirect_url);
    } catch {
      setError("Payment could not be started. Please try again or book via WhatsApp.");
    } finally {
      setPaying(false);
    }
  }

  const whatsAppFallback = createWhatsAppLink(
    bookingMessages.bookingBar(service, area, [date, time].filter(Boolean).join(" ")),
  );

  return (
    <div className="mx-auto max-w-3xl">
      {cancelled ? (
        <p className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
          Payment was cancelled — your booking is not confirmed yet. You can try again below.
        </p>
      ) : null}

      <ol className="mb-8 flex items-center justify-center gap-0" aria-label="Booking progress">
        {stepLabels.map((label, index) => {
          const stepNumber = index + 1;
          return (
            <li key={label} className="flex items-center">
              {index > 0 ? <span className="mx-3 h-px w-10 bg-brand-border sm:w-14" aria-hidden /> : null}
              <span className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition",
                    step === stepNumber && "border-brand-blue bg-brand-blue text-white shadow-glow",
                    step > stepNumber && "border-brand-gold bg-brand-gold text-white",
                    step < stepNumber && "border-brand-border bg-white text-brand-muted",
                  )}
                >
                  {stepNumber}
                </span>
                <span
                  className={cn(
                    "hidden text-xs font-semibold sm:block",
                    step === stepNumber ? "text-brand-text" : "text-brand-muted",
                  )}
                >
                  {label}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      {step === 1 ? (
        <section className="rounded-card border border-brand-border bg-white p-6 shadow-card sm:p-8">
          <h2 className="heading-serif text-2xl font-semibold text-brand-text">Choose your service</h2>
          <p className="mt-1 text-sm text-brand-muted">
            Prices shown upfront — the final quote is confirmed before your appointment.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {homeServices.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setService(item.name)}
                className={cn(
                  "overflow-hidden rounded-2xl border-2 bg-white text-left transition hover:-translate-y-0.5",
                  service === item.name
                    ? "border-brand-blue shadow-[0_12px_32px_rgba(11,77,255,0.22)]"
                    : "border-brand-border hover:border-[#B9CDFF]",
                )}
              >
                <span className="relative block h-24">
                  <Image src={item.image} alt="" fill sizes="200px" className="object-cover" />
                </span>
                <span className="block px-3.5 py-3">
                  <b className="heading-serif block text-base font-semibold text-brand-text">
                    {item.name}
                  </b>
                  <span className="mt-0.5 block text-xs text-brand-muted">{item.price}</span>
                  {service === item.name ? (
                    <span className="mt-1.5 block text-[11px] font-bold text-brand-blue">
                      Selected ✓
                    </span>
                  ) : null}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn-shimmer inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-8 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              Continue
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="rounded-card border border-brand-border bg-white p-6 shadow-card sm:p-8">
          <h2 className="heading-serif text-2xl font-semibold text-brand-text">When &amp; where?</h2>
          <p className="mt-1 text-sm text-brand-muted">
            We serve homes, hotels, offices and villas across all seven emirates, 24/7.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Your name">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
            </Field>
            <Field label="Phone / WhatsApp">
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+971 5x xxx xxxx"
                inputMode="tel"
                className={inputClass}
              />
            </Field>
            <Field label="Emirate / Area">
              <select value={area} onChange={(event) => setArea(event.target.value)} className={inputClass}>
                {areaOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Location type">
              <select
                value={locationType}
                onChange={(event) => setLocationType(event.target.value)}
                className={inputClass}
              >
                {["Home", "Hotel", "Office", "Villa"].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Date">
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Time">
              <select value={time} onChange={(event) => setTime(event.target.value)} className={inputClass}>
                {timeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="Notes (optional)">
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={2}
                  placeholder="Anything the professional should know…"
                  className={inputClass}
                />
              </Field>
            </div>
          </div>
          {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
          <div className="mt-7 flex justify-between gap-3">
            <BackButton onClick={() => setStep(1)} />
            <button
              type="button"
              onClick={nextFromDetails}
              className="btn-shimmer inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-8 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              Review booking
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="rounded-card border border-brand-border bg-white p-6 shadow-card sm:p-8">
          <h2 className="heading-serif text-2xl font-semibold text-brand-text">Review &amp; reserve</h2>
          <p className="mt-1 text-sm text-brand-muted">
            Your slot is only confirmed once the deposit is paid — it&apos;s deducted from your final
            bill.
          </p>
          <dl className="mt-6 rounded-2xl border border-brand-border bg-brand-soft px-6 py-4">
            <ReviewRow label="Service" value={service} />
            <ReviewRow label="Estimated price" value={selectedService?.price ?? "On request"} />
            <ReviewRow label="Location" value={`${area} (${locationType})`} />
            <ReviewRow label="Date & time" value={[date, time].filter(Boolean).join(" · ") || "—"} />
            <ReviewRow label="Booked by" value={`${name} · ${phone}`} last />
          </dl>
          <div className="mt-5 flex items-center gap-5 rounded-2xl border border-[#C9D9FF] bg-[#EAF1FF] px-6 py-5">
            <span className="heading-serif whitespace-nowrap text-3xl font-bold text-brand-dark">
              AED {DEPOSIT_AED}
            </span>
            <p className="text-xs leading-5 text-[#33406B]">
              <b>Booking deposit — pay now to lock your slot.</b>
              <br />
              Fully deducted from your final price. Free cancellation up to 4 hours before your
              appointment.
            </p>
          </div>

          {notConfigured ? (
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
              Online payment isn&apos;t live yet — please confirm this booking on WhatsApp instead
              and our team will send you a secure payment link.
            </div>
          ) : null}
          {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}

          <div className="mt-7 flex flex-col justify-between gap-3 sm:flex-row">
            <BackButton onClick={() => setStep(2)} />
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsAppFallback}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border border-brand-border px-6 text-sm font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
              >
                <MessageCircle size={16} aria-hidden />
                Book via WhatsApp
              </a>
              <button
                type="button"
                onClick={payDeposit}
                disabled={paying || notConfigured}
                className="btn-shimmer inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-8 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Lock size={15} aria-hidden />
                {paying ? "Starting secure payment…" : `Pay AED ${DEPOSIT_AED} deposit`}
              </button>
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-brand-muted">
            Secured by Ziina · Cards, Apple Pay &amp; Google Pay · You&apos;ll be redirected to
            Ziina&apos;s payment page.
          </p>
        </section>
      ) : null}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border-[1.5px] border-brand-border bg-brand-soft px-4 py-3 text-sm text-brand-text outline-none transition focus:border-brand-blue focus:bg-white focus:shadow-[0_0_0_3px_rgba(11,77,255,0.12)]";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

function ReviewRow({ label, value, last = false }: { label: string; value: string; last?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 py-2.5 text-sm",
        !last && "border-b border-dashed border-brand-border",
      )}
    >
      <dt className="text-brand-muted">{label}</dt>
      <dd className="text-right font-semibold text-brand-text">{value}</dd>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border border-brand-border px-6 text-sm font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
    >
      <ArrowLeft size={16} aria-hidden />
      Back
    </button>
  );
}
