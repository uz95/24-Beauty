"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { homeServices } from "@/data/services";
import { dubaiAreas, emirates } from "@/data/locations";
import { createWhatsAppLink } from "@/lib/whatsapp";

type FormState = {
  name: string;
  phone: string;
  location: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  location: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState("");
  const locationOptions = [...dubaiAreas.slice(0, 10), ...emirates];

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name || !form.phone || !form.location || !form.service) {
      setError("Please add your name, phone, location and service.");
      return;
    }
    setError("");
    const text = [
      "Hello HomeSalon24, I would like to make a booking enquiry.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Location: ${form.location}`,
      `Selected service: ${form.service}`,
      `Preferred date: ${form.date || "Flexible"}`,
      `Preferred time: ${form.time || "Flexible"}`,
      `Message: ${form.message || "No additional message."}`,
    ].join("\n");
    window.open(createWhatsAppLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-card border border-brand-border bg-white p-5 shadow-card">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" required value={form.name} onChange={(value) => update("name", value)} />
        <Field label="Phone" required value={form.phone} onChange={(value) => update("phone", value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-brand-text">
          Location
          <select
            required
            value={form.location}
            onChange={(event) => update("location", event.target.value)}
            className="min-h-12 rounded-2xl border border-brand-border px-4 text-brand-muted outline-none focus:border-brand-blue"
          >
            <option value="">Select area</option>
            {locationOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-brand-text">
          Selected service
          <select
            required
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
            className="min-h-12 rounded-2xl border border-brand-border px-4 text-brand-muted outline-none focus:border-brand-blue"
          >
            <option value="">Select service</option>
            {homeServices.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Preferred date" type="date" value={form.date} onChange={(value) => update("date", value)} />
        <Field label="Preferred time" type="time" value={form.time} onChange={(value) => update("time", value)} />
      </div>
      <label className="grid gap-2 text-sm font-semibold text-brand-text">
        Message
        <textarea
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          rows={4}
          className="rounded-2xl border border-brand-border px-4 py-3 text-brand-muted outline-none focus:border-brand-blue"
          placeholder="Share any service notes, hotel room details or timing preferences."
        />
      </label>
      {error ? <p className="text-sm font-semibold text-red-600">{error}</p> : null}
      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-brand-blue px-6 text-sm font-bold text-white shadow-glow transition hover:bg-brand-dark"
      >
        Send on WhatsApp
        <Send size={17} aria-hidden />
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-brand-text">
      {label}
      <input
        required={required}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 rounded-2xl border border-brand-border px-4 text-brand-muted outline-none focus:border-brand-blue"
      />
    </label>
  );
}
