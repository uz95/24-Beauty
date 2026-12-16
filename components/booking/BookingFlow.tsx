"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Minus, Plus, Users } from "lucide-react";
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
import { areaLabel, cities } from "@/data/cities";
import { bookingTimes } from "@/lib/day";
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const stepLabels = ["Category", "Services", "Details", "Send"];

export function BookingFlow() {
  const searchParams = useSearchParams();
  const preselected =
    searchParams.get("service") ??
    searchParams.get("category") ??
    searchParams.get("package") ??
    "";

  const [initial] = useState(() => {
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
  });

  const [step, setStep] = useState(initial.categoryId ? 2 : 1);
  const [categoryId, setCategoryId] = useState(initial.categoryId);
  const [selectedIds, setSelectedIds] = useState<string[]>(initial.serviceIds);
  const [persons, setPersons] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState(searchParams.get("area") ?? "Dubai Marina");
  const [locationType, setLocationType] = useState("Home");
  const [date, setDate] = useState(searchParams.get("date") ?? "");
  const [time, setTime] = useState(() => {
    const asked = searchParams.get("time") ?? "";
    return bookingTimes.includes(asked) ? asked : "7:00 PM";
  });
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  // Each step starts at its top, not where the last one was scrolled to.
  const top = useRef<HTMLDivElement>(null);
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    top.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const category = getCategory(categoryId);
  const services = getCategoryServices(categoryId);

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

  const whatsAppBooking = createWhatsAppLink(
    bookingMessages.fullBooking({
      services: selectedServices.map((item) => `${item.name} (${formatServicePrice(item)})`),
      persons,
      location: `${area} (${locationType})`,
      dateTime: [date, time].filter(Boolean).join(", "),
      total: total > 0 ? `${hasFromPrice ? "from " : ""}${formatAed(total)}` : "",
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
    }),
  );

  return (
    <div ref={top} className="mx-auto max-w-3xl">
      <ol className="mb-8 flex items-center justify-center gap-0" aria-label="Booking progress">
        {stepLabels.map((label, index) => {
          const stepNumber = index + 1;
          return (
            <li key={label} className="flex items-center">
              {index > 0 ? <span className="mx-2 h-px w-6 bg-line sm:mx-3 sm:w-12" aria-hidden /> : null}
              <span className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-base font-bold transition",
                    step === stepNumber && "border-polish bg-polish text-white ",
                    step > stepNumber && "border-ink bg-ink text-white",
                    step < stepNumber && "border-line bg-white text-mute",
                  )}
                >
                  {step > stepNumber ? <Check size={16} aria-hidden /> : stepNumber}
                </span>
                <span
                  className={cn(
                    "hidden text-[0.95rem] font-semibold sm:block",
                    step === stepNumber ? "text-ink" : "text-mute",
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
        <section className="step-in rounded-panel bg-white p-5 sm:p-10">
          <h2 className="text-[2.2rem] text-ink">Choose a category</h2>
          <p className="mt-1 text-base text-mute">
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
                    ? "border-polish "
                    : "border-line hover:border-ink",
                )}
              >
                <span className="relative block h-28 sm:h-36">
                  <Image src={item.image} alt="" fill sizes="220px" className="object-cover" />
                </span>
                <span className="block px-3.5 py-3">
                  <b className="block font-display text-[1.5rem] font-[640] leading-tight text-ink">
                    {item.name}
                  </b>
                  <span className="mt-0.5 block text-[0.95rem] leading-snug text-mute">
                    {item.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 2 && category ? (
        <section className="step-in rounded-panel bg-white p-5 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[2.2rem] text-ink">
                {category.name} services
              </h2>
              <p className="mt-1 text-base text-mute">
                Choose up to {MAX_SERVICES_PER_BOOKING} services. All prices shown are per person.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-[0.95rem] font-bold text-polish underline-offset-2 hover:underline"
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
                          ? "border-polish bg-powder "
                          : "border-line bg-white hover:border-ink",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition",
                          selected
                            ? "border-polish bg-polish text-white"
                            : "border-line bg-white text-transparent",
                        )}
                        aria-hidden
                      >
                        <Check size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-bold text-ink">{item.name}</span>
                        <span className="mt-0.5 block text-[0.95rem] leading-snug text-mute">
                          {item.description}
                        </span>
                      </span>
                      <span className="shrink-0 text-right text-base font-bold text-polish-dark">
                        {formatServicePrice(item)}
                      </span>
                    </button>
                  ) : (
                    <div className="flex w-full items-center gap-3.5 rounded-2xl border-2 border-dashed border-line bg-powder/60 px-4 py-3.5">
                      <span className="min-w-0 flex-1">
                        <span className="block text-base font-bold text-ink">{item.name}</span>
                        <span className="mt-0.5 block text-[0.95rem] leading-snug text-mute">
                          {item.note ?? item.description}
                        </span>
                      </span>
                      <a
                        href={createWhatsAppLink(bookingMessages.service(item.name))}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[0.95rem] font-bold text-ink transition hover:border-polish hover:text-polish"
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-powder px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-polish shadow-sm">
                <Users size={18} aria-hidden />
              </span>
              <div>
                <p className="text-base font-bold text-ink">How many persons?</p>
                <p className="text-[0.95rem] text-mute">The total multiplies per person.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPersons((value) => Math.max(1, value - 1))}
                disabled={persons <= 1}
                aria-label="Fewer persons"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-polish hover:text-polish disabled:opacity-40"
              >
                <Minus size={15} aria-hidden />
              </button>
              <span className="w-6 text-center text-lg font-bold text-ink">{persons}</span>
              <button
                type="button"
                onClick={() => setPersons((value) => Math.min(MAX_PERSONS, value + 1))}
                disabled={persons >= MAX_PERSONS}
                aria-label="More persons"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-polish hover:text-polish disabled:opacity-40"
              >
                <Plus size={15} aria-hidden />
              </button>
            </div>
          </div>

          {selectedServices.length > 0 ? (
            <p className="mt-4 rounded-xl bg-blush px-4 py-3 text-base font-semibold text-polish-dark">
              {selectedServices.length} service{selectedServices.length > 1 ? "s" : ""} ×{" "}
              {persons} person{persons > 1 ? "s" : ""}. Total {formatAed(total)}
            </p>
          ) : null}
          {error ? <p className="mt-4 text-base font-semibold text-red-600">{error}</p> : null}

          <div className="mt-7 flex justify-between gap-3">
            <BackButton onClick={() => setStep(1)} />
            <button
              type="button"
              onClick={nextFromServices}
              className="btn btn-primary"
            >
              Continue
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="step-in rounded-panel bg-white p-5 sm:p-10">
          <h2 className="text-[2.2rem] text-ink">When &amp; where?</h2>
          <p className="mt-1 text-base text-mute">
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
                {cities.map((city) => (
                  <optgroup key={city.slug} label={city.name}>
                    {city.areas.map((item) => (
                      <option key={item} value={areaLabel(city, item)}>
                        {item}
                      </option>
                    ))}
                    <option value={city.name}>{city.name}, another area</option>
                  </optgroup>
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
                min={new Date().toISOString().slice(0, 10)}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Time">
              <select value={time} onChange={(event) => setTime(event.target.value)} className={inputClass}>
                {bookingTimes.map((option) => (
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
          {error ? <p className="mt-4 text-base font-semibold text-red-600">{error}</p> : null}
          <div className="mt-7 flex justify-between gap-3">
            <BackButton onClick={() => setStep(2)} />
            <button
              type="button"
              onClick={nextFromDetails}
              className="btn btn-primary"
            >
              Review booking
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </section>
      ) : null}

      {step === 4 ? (
        <section className="step-in rounded-panel bg-white p-5 sm:p-10">
          <h2 className="text-[2.2rem] text-ink">Check and send</h2>
          <p className="mt-1 text-base text-mute">
            WhatsApp opens with everything below already written. Press send, and the team replies to confirm your time.
          </p>
          <dl className="mt-6 rounded-2xl border border-line bg-powder px-6 py-4">
            {selectedServices.map((item) => (
              <ReviewRow
                key={item.id}
                label={item.name}
                value={formatServicePrice(item)}
              />
            ))}
            <ReviewRow label="Persons" value={`× ${persons}`} />
            <ReviewRow label="Location" value={`${area} (${locationType})`} />
            <ReviewRow label="Date & time" value={[date, time].filter(Boolean).join(", ") || "—"} />
            <ReviewRow label="Booked by" value={`${name}, ${phone}`} last={!notes.trim()} />
            {notes.trim() ? <ReviewRow label="Notes" value={notes.trim()} last /> : null}
          </dl>
          <div className="mt-5 flex flex-col gap-3 rounded-2xl sm:flex-row sm:items-center sm:gap-6 bg-blush px-6 py-5">
            <span className="figures whitespace-nowrap text-4xl text-ink">
              {formatAed(total)}
            </span>
            <p className="text-[0.95rem] leading-snug text-ink">
              <b>Estimated total. Nothing is charged here.</b>
              <br />
              {hasFromPrice
                ? "Some services have starting prices. Any difference for extra length or add-ons is confirmed by our team before your appointment. "
                : null}
              Extra charges may apply for hotels, late-night visits and transport. Free cancellation
              up to 4 hours before your appointment.
            </p>
          </div>

          <div className="mt-7 flex flex-col-reverse justify-between gap-3 sm:flex-row">
            <BackButton onClick={() => setStep(3)} />
            <a href={whatsAppBooking} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
              <MessageCircle size={20} aria-hidden />
              Send booking on WhatsApp
            </a>
          </div>
        </section>
      ) : null}
    </div>
  );
}

const inputClass = "field";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.95rem] font-semibold text-ink">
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
        "flex items-center justify-between gap-4 py-2.5 text-base",
        !last && "border-b border-dashed border-line",
      )}
    >
      <dt className="text-mute">{label}</dt>
      <dd className="text-right font-semibold text-ink">{value}</dd>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="btn btn-line"
    >
      <ArrowLeft size={16} aria-hidden />
      Back
    </button>
  );
}
