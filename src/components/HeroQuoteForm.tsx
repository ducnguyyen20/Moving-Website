"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeroQuoteForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [suburb, setSuburb] = useState("");
  const [jobType, setJobType] = useState("");

  const isValid = name.trim() && email.trim() && phone.trim() && suburb.trim() && jobType;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    // In production this would POST to your backend / CRM before continuing.
    router.push("/quote");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
        <span aria-hidden>✨</span> Get Instant Quote
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Tell us a few details and we&apos;ll point you to the right next step.
      </p>

      <div className="mt-6 space-y-4">
        <Field label="Name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="input"
          />
        </Field>

        <Field label="Email">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="input"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Phone">
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0400 000 000"
              className="input"
            />
          </Field>
          <Field label="Suburb">
            <input
              value={suburb}
              onChange={(e) => setSuburb(e.target.value)}
              placeholder="e.g. Richmond"
              className="input"
            />
          </Field>
        </div>

        <Field label="Job type">
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="input"
          >
            <option value="">Select job type</option>
            <option value="residential">Residential move</option>
            <option value="commercial">Commercial / office move</option>
            <option value="removal">Single item / furniture removal</option>
          </select>
        </Field>
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="mt-6 w-full rounded-lg bg-navy-900 py-3.5 font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Continue →
      </button>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-900">{label}</span>
      {children}
    </label>
  );
}
