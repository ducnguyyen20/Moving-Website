"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { searchSuburbs, Suburb } from "@/lib/suburbs";
import { savePendingLead } from "@/lib/session";

const JOB_TYPES = [
  "Residential Move",
  "Commercial Move",
  "Furniture Delivery",
  "Furniture Removal",
  "Interstate Move",
  "Packing Service",
  "Other",
];

export default function InstantQuoteSection() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [suburbQuery, setSuburbQuery] = useState("");
  const [suburb, setSuburb] = useState<Suburb | null>(null);
  const [suburbOpen, setSuburbOpen] = useState(false);
  const [jobType, setJobType] = useState("");
  const suburbListId = useId();

  const results = searchSuburbs(suburbQuery);
  const isValid = name.trim() && email.trim() && mobile.trim() && suburb && jobType;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid || !suburb) return;
    savePendingLead({
      name,
      email,
      mobile,
      suburb: `${suburb.suburb} VIC ${suburb.postcode}`,
      jobType,
    });
    router.push("/quote");
  }

  return (
    <section id="instant-quote" className="scroll-mt-24 bg-navy-50">
      <div className="mx-auto max-w-2xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-slate-900">Instant Quote</h2>
          <p className="mt-2 text-slate-500">
            Tell us a few details and we&apos;ll start your estimate.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <FormField label="Full Name">
            <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
          </FormField>

          <FormField label="Email Address">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
            />
          </FormField>

          <FormField label="Mobile Number">
            <input
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="04XX XXX XXX"
              className="input"
            />
          </FormField>

          <FormField label="Customer Suburb">
            <div className="relative">
              <input
                role="combobox"
                aria-expanded={suburbOpen}
                aria-controls={suburbListId}
                value={suburbQuery}
                onChange={(e) => {
                  setSuburbQuery(e.target.value);
                  setSuburb(null);
                  setSuburbOpen(true);
                }}
                onFocus={() => setSuburbOpen(true)}
                onBlur={() => setTimeout(() => setSuburbOpen(false), 120)}
                placeholder="Start typing a suburb..."
                className="input"
              />
              {suburbOpen && results.length > 0 && (
                <ul id={suburbListId} className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                  {results.map((s) => (
                    <li key={`${s.suburb}-${s.postcode}`}>
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setSuburb(s);
                          setSuburbQuery(`${s.suburb} VIC ${s.postcode}`);
                          setSuburbOpen(false);
                        }}
                        className="block w-full px-4 py-2.5 text-left text-slate-700 hover:bg-navy-50"
                      >
                        {s.suburb} <span className="text-slate-400">VIC {s.postcode}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Pick a suburb from the list — this is a validated dropdown, not free text.
            </p>
          </FormField>

          <FormField label="Job Type">
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="input"
            >
              <option value="">Select job type</option>
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </FormField>

          <button
            type="submit"
            disabled={!isValid}
            className="w-full rounded-lg bg-navy-900 py-3.5 font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Continue →
          </button>
        </form>
      </div>
    </section>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-900">{label}</span>
      {children}
    </label>
  );
}
