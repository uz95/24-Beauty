"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, MapPin, Search, Sparkles } from "lucide-react";
import { homeServices } from "@/data/services";
import { dubaiAreas, emirates } from "@/data/locations";

export function BookingBar() {
  const router = useRouter();
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const locationOptions = useMemo(() => [...dubaiAreas.slice(0, 8), ...emirates], []);

  function submit() {
    if (!service || !location) {
      setError("Choose a service and location to continue.");
      return;
    }
    setError("");
    const params = new URLSearchParams({ service, area: location });
    if (date) params.set("date", date);
    router.push(`/book?${params.toString()}`);
  }

  return (
    <div className="container relative z-20 -mt-12 md:-mt-9">
      <div className="rounded-[28px] border border-white/70 bg-white p-4 shadow-card md:p-3">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center">
          <label className="flex items-center gap-3 rounded-2xl bg-brand-soft/60 px-4 py-3 transition hover:bg-brand-soft md:bg-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue shadow-sm">
              <Sparkles size={18} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-brand-text">Choose Service</span>
              <select
                value={service}
                onChange={(event) => setService(event.target.value)}
                className="mt-1 w-full bg-transparent text-sm text-brand-muted outline-none"
                aria-label="Choose service"
              >
                <option value="">Hair, Makeup, Nails...</option>
                {homeServices.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className="flex items-center gap-3 rounded-2xl bg-brand-soft/60 px-4 py-3 transition hover:bg-brand-soft md:bg-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue shadow-sm">
              <MapPin size={18} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-brand-text">Your Location</span>
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="mt-1 w-full bg-transparent text-sm text-brand-muted outline-none"
                aria-label="Choose location"
              >
                <option value="">Dubai Marina</option>
                {locationOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className="flex items-center gap-3 rounded-2xl bg-brand-soft/60 px-4 py-3 transition hover:bg-brand-soft md:bg-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue shadow-sm">
              <CalendarDays size={18} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-brand-text">Date</span>
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="mt-1 w-full bg-transparent text-sm text-brand-muted outline-none"
                aria-label="Preferred date"
              />
            </span>
          </label>
          <button
            type="button"
            onClick={submit}
            className="btn-shimmer inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-brand-dark to-brand-blue px-7 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
          >
            Check availability
            <Search size={17} aria-hidden />
          </button>
        </div>
        {error ? <p className="mt-3 px-2 text-sm font-semibold text-red-600">{error}</p> : null}
      </div>
    </div>
  );
}
