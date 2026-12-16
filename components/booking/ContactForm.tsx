"use client";

import { FormEvent, useState } from "react";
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
      `Service: ${form.service}`,
      `Preferred date: ${form.date || "Flexible"}`,
      `Preferred time: ${form.time || "Flexible"}`,
      `Message: ${form.message || "No additional message."}`,
    ].join("\n");
    window.open(createWhatsAppLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-panel bg-powder p-5 sm:p-9 ">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" required value={form.name} onChange={(value) => update("name", value)} />
        <Field label="Phone" required value={form.phone} onChange={(value) => update("phone", value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-base font-semibold text-ink">
          Location
          <select
            required
            value={form.location}
            onChange={(event) => update("location", event.target.value)}
            className="field font-normal"
          >
            <option value="">Select area</option>
            {locationOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-base font-semibold text-ink">
          Service
          <select
            required
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
            className="field font-normal"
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
      <label className="grid gap-2 text-base font-semibold text-ink">
        Message
        <textarea
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          rows={4}
          className="field font-normal"
          placeholder="Hotel and room number, hair length, anything we should know"
        />
      </label>
      {error ? <p className="text-sm font-semibold text-red-600">{error}</p> : null}
      <button
        type="submit"
        className="btn btn-primary"
      >
        Send on WhatsApp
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
    <label className="grid gap-2 text-base font-semibold text-ink">
      {label}
      <input
        required={required}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field font-normal"
      />
    </label>
  );
}
