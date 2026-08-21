"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Lock, MessageCircle, Minus, Plus, Users } from "lucide-react";
import {
  MAX_PERSONS,
  MAX_SERVICES_PER_BOOKING,
  bookingCategories,
  bookingServices,
  formatAed,
  formatServicePrice,
  getCategory,
  getCategoryServices,
} from "@/data/booking-services";
import { serviceCatalog } from "@/data/services";
import { dubaiAreas, emirates } from "@/data/locations";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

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

const stepLabels = ["Category", "Services", "Details", "Pay & Confirm"];

export function BookingFlow() {
  const searchParams = useSearchParams();
  const preselected =
    searchParams.get("service") ??
    searchParams.get("category") ??
    searchParams.get("package") ??
    "";
  const cancelled = searchParams.get("cancelled") === "1";

  const initial = useMemo(() => {
    const query = preselected.trim().toLowerCase();
    if (!query) return { categoryId: "", serviceIds: [] as string[] };

    // 1. Direct category match ("Hair", "nails", …)
    const categoryMatch = bookingCategories.find(
      (item) => item.id === query || item.name.toLowerCase() === query,
    );
    if (categoryMatch) return { categoryId: categoryMatch.id, serviceIds: [] as string[] };

    // 2. Exact bookable service match — preselect it inside its category.
    for (const [catId, items] of Object.entries(bookingServices)) {
      const item = items.find((entry) => entry.name.toLowerCase() === query);
      if (item) {
        return { categoryId: catId, serviceIds: item.priceAed != null ? [item.id] : [] };
      }
    }

    // 3. Legacy catalog links ("Keratin treatment", …) — open the right category.
    const legacy = serviceCatalog.find((entry) => entry.name.toLowerCase() === query);
    if (legacy) {
      const legacyCategory = legacy.category.toLowerCase().startsWith("waxing")
        ? "waxing"
        : legacy.category.toLowerCase();
      if (bookingCategories.some((item) => item.id === legacyCategory)) {
        return { categoryId: legacyCategory, serviceIds: [] as string[] };
      }
    }
    return { categoryId: "", serviceIds: [] as string[] };
  }, [preselected]);

  const [step, setStep] = useState(initial.categoryId ? 2 : 1);
  const [categoryId, setCategoryId] = useState(initial.categoryId);
  const [selectedIds, setSelectedIds] = useState<string[]>(initial.serviceIds);
  const [persons, setPersons] = useState(1);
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

  const category = getCategory(categoryId);
  const services = getCategoryServices(categoryId);
  const areaOptions = useMemo(() => [...dubaiAreas, ...emirates], []);

  const selectedServices = services.filter((item) => selectedIds.includes(item.id));
  const perPersonTotal = selectedServices.reduce((sum, item) => sum + (item.priceAed ?? 0), 0);
  const total = perPersonTotal * persons;
  const hasFromPrice = selectedServices.some((item) => item.from);

  function chooseCategory(id: string) {
    if (id !== categoryId) {
      setSelectedIds([]);
    }
    setCategoryId(id);
    setError("");
    setStep(2);
  }

  function toggleService(id: string) {
    setError("");
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }
      if (current.length >= MAX_SERVICES_PER_BOOKING) {
        setError(`You can choose up to ${MAX_SERVICES_PER_BOOKING} services per booking.`);
        return current;
      }
      return [...current, id];
    });
  }

  function nextFromServices() {
    if (selectedServices.length === 0) {
      setError("Please choose at least one service to continue.");
      return;
    }
    setError("");
    setStep(3);
  }

  function nextFromDetails() {
    if (!name.trim() || !phone.trim() || !date) {
      setError("Please add your name, phone number and preferred date.");
      return;
    }
    setError("");
    setStep(4);
  }

  async function payNow() {
    setPaying(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceIds: selectedIds,
          persons,
          area,
          locationType,
          date,
          time,
          name,
          phone,
          notes,
        }),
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
    bookingMessages.fullBooking(
      selectedServices.map((item) => item.name),
      persons,
      area,
      [date, time].filter(Boolean).join(" "),
      total > 0 ? formatAed(total) : undefined,
    ),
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
              {index > 0 ? <span className="mx-2 h-px w-6 bg-brand-border sm:mx-3 sm:w-12" aria-hidden /> : null}
              <span className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition",
                    step === stepNumber && "border-brand-blue bg-brand-blue text-white shadow-glow",
                    step > stepNumber && "border-brand-gold bg-brand-gold text-white",
                    step < stepNumber && "border-brand-border bg-white text-brand-muted",
                  )}
                >
                  {step > stepNumber ? <Check size={16} aria-hidden /> : stepNumber}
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
          <h2 className="heading-serif text-2xl font-semibold text-brand-text">Choose a category</h2>
          <p className="mt-1 text-sm text-brand-muted">
            Pick a category to see the full service menu with prices.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3.5 md:grid-cols-3">
            {bookingCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseCategory(item.id)}
                className={cn(
                  "overflow-hidden rounded-2xl border-2 bg-white text-left transition hover:-translate-y-0.5",
                  categoryId === item.id
                    ? "border-brand-blue shadow-[0_12px_32px_rgba(11,77,255,0.22)]"
                    : "border-brand-border hover:border-[#B9CDFF]",
                )}
              >
                <span className="relative block h-24">
                  <Image src={item.image} alt="" fill sizes="220px" className="object-cover" />
                </span>
                <span className="block px-3.5 py-3">
                  <b className="heading-serif block text-base font-semibold text-brand-text">
                    {item.name}
                  </b>
                  <span className="mt-0.5 block text-xs leading-4 text-brand-muted">
                    {item.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 2 && category ? (
        <section className="rounded-card border border-brand-border bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="heading-serif text-2xl font-semibold text-brand-text">
                {category.name} services
              </h2>
              <p className="mt-1 text-sm text-brand-muted">
                Choose up to {MAX_SERVICES_PER_BOOKING} services. All prices shown are per person.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-bold text-brand-blue underline-offset-2 hover:underline"
            >
              Change category
            </button>
          </div>

          <ul className="mt-6 space-y-2.5">
            {services.map((item) => {
              const selected = selectedIds.includes(item.id);
              const bookable = item.priceAed != null;
              return (
                <li key={item.id}>
                  {bookable ? (
                    <button
                      type="button"
                      onClick={() => toggleService(item.id)}
                      aria-pressed={selected}
                      className={cn(
                        "flex w-full items-center gap-3.5 rounded-2xl border-2 px-4 py-3.5 text-left transition",
                        selected
                          ? "border-brand-blue bg-[#F3F7FF] shadow-[0_8px_24px_rgba(11,77,255,0.14)]"
                          : "border-brand-border bg-white hover:border-[#B9CDFF]",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition",
                          selected
                            ? "border-brand-blue bg-brand-blue text-white"
                            : "border-brand-border bg-white text-transparent",
                        )}
                        aria-hidden
                      >
                        <Check size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-brand-text">{item.name}</span>
                        <span className="mt-0.5 block text-xs leading-4 text-brand-muted">
                          {item.description}
                        </span>
                      </span>
                      <span className="shrink-0 text-right text-sm font-bold text-brand-dark">
                        {formatServicePrice(item)}
                      </span>
                    </button>
                  ) : (
                    <div className="flex w-full items-center gap-3.5 rounded-2xl border-2 border-dashed border-brand-border bg-brand-soft/60 px-4 py-3.5">
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-brand-text">{item.name}</span>
                        <span className="mt-0.5 block text-xs leading-4 text-brand-muted">
                          {item.note ?? item.description}
                        </span>
                      </span>
                      <a
                        href={createWhatsAppLink(bookingMessages.service(item.name))}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-pill border border-brand-border px-3.5 py-2 text-xs font-bold text-brand-text transition hover:border-brand-blue hover:text-brand-blue"
                      >
                        <MessageCircle size={13} aria-hidden />
                        Get quote
                      </a>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-border bg-brand-soft px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-blue shadow-sm">
                <Users size={18} aria-hidden />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-text">How many persons?</p>
                <p className="text-xs text-brand-muted">The total multiplies per person.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPersons((value) => Math.max(1, value - 1))}
                disabled={persons <= 1}
                aria-label="Fewer persons"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-white text-brand-text transition hover:border-brand-blue hover:text-brand-blue disabled:opacity-40"
              >
                <Minus size={15} aria-hidden />
              </button>
              <span className="w-6 text-center text-lg font-bold text-brand-text">{persons}</span>
              <button
                type="button"
                onClick={() => setPersons((value) => Math.min(MAX_PERSONS, value + 1))}
                disabled={persons >= MAX_PERSONS}
                aria-label="More persons"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-white text-brand-text transition hover:border-brand-blue hover:text-brand-blue disabled:opacity-40"
              >
                <Plus size={15} aria-hidden />
              </button>
            </div>
          </div>

          {selectedServices.length > 0 ? (
            <p className="mt-4 rounded-xl bg-[#EAF1FF] px-4 py-3 text-sm font-semibold text-brand-dark">
              {selectedServices.length} service{selectedServices.length > 1 ? "s" : ""} ×{" "}
              {persons} person{persons > 1 ? "s" : ""} — Total {formatAed(total)}
            </p>
          ) : null}
          {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}

          <div className="mt-7 flex justify-between gap-3">
            <BackButton onClick={() => setStep(1)} />
            <button
              type="button"
              onClick={nextFromServices}
              className="btn-shimmer inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-8 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              Continue
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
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
            <BackButton onClick={() => setStep(2)} />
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

      {step === 4 ? (
        <section className="rounded-card border border-brand-border bg-white p-6 shadow-card sm:p-8">
          <h2 className="heading-serif text-2xl font-semibold text-brand-text">Review &amp; pay</h2>
          <p className="mt-1 text-sm text-brand-muted">
            Your appointment is confirmed as soon as your payment is complete.
          </p>
          <dl className="mt-6 rounded-2xl border border-brand-border bg-brand-soft px-6 py-4">
            {selectedServices.map((item) => (
              <ReviewRow
                key={item.id}
                label={item.name}
                value={formatServicePrice(item)}
              />
            ))}
            <ReviewRow label="Persons" value={`× ${persons}`} />
            <ReviewRow label="Location" value={`${area} (${locationType})`} />
            <ReviewRow label="Date & time" value={[date, time].filter(Boolean).join(" · ") || "—"} />
            <ReviewRow label="Booked by" value={`${name} · ${phone}`} last />
          </dl>
          <div className="mt-5 flex items-center gap-5 rounded-2xl border border-[#C9D9FF] bg-[#EAF1FF] px-6 py-5">
            <span className="heading-serif whitespace-nowrap text-3xl font-bold text-brand-dark">
              {formatAed(total)}
            </span>
            <p className="text-xs leading-5 text-[#33406B]">
              <b>Total to pay now — your booking is fully paid and confirmed.</b>
              <br />
              {hasFromPrice
                ? "Some services have starting prices — any difference for extra length or add-ons is confirmed by our team before your appointment. "
                : null}
              Extra charges may apply for hotels, late-night visits and transport. Free cancellation
              up to 4 hours before your appointment.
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
            <BackButton onClick={() => setStep(3)} />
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
                onClick={payNow}
                disabled={paying || notConfigured}
                className="btn-shimmer inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-8 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Lock size={15} aria-hidden />
                {paying ? "Starting secure payment…" : `Pay ${formatAed(total)}`}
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
