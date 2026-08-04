"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { Booking, BookingStatus, getBooking, updateContact } from "@/lib/session";

const STATUS_STEPS: BookingStatus[] = [
  "Quote Generated",
  "Under Review",
  "Approved",
  "Scheduled",
  "Completed",
];

const FUTURE_CARDS = [
  { icon: "💬", label: "Messages" },
  { icon: "🧾", label: "Invoices" },
  { icon: "📜", label: "Booking History" },
  { icon: "📅", label: "Upcoming Moves" },
];

export default function DashboardPage() {
  const [booking, setBooking] = useState<Booking | null | undefined>(undefined);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Reading localStorage (a client-only external store) can't safely happen during the initial
  // render — it would mismatch the server-rendered HTML. An effect + a brief "Loading…" state is
  // the correct pattern here, not a lazy useState initializer.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- syncing from a client-only external
       store (localStorage) on mount; this is the documented exception, not a state derivation */
    const b = getBooking();
    setBooking(b);
    if (b) {
      setName(b.contact.name);
      setEmail(b.contact.email);
      setPhone(b.contact.phone);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  function saveContact() {
    updateContact({ name, email, phone });
    setBooking(getBooking());
    setEditing(false);
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-slate-900">Customer Dashboard</h1>

        {booking === undefined && <p className="mt-6 text-slate-500">Loading…</p>}

        {booking === null && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-slate-600">No booking yet.</p>
            <Link
              href="/services#instant-quote"
              className="mt-4 inline-block rounded-lg bg-navy-900 px-6 py-3 font-semibold text-white transition hover:bg-navy-800"
            >
              Get an Instant Quote
            </Link>
          </div>
        )}

        {booking && (
          <div className="mt-8 space-y-8">
            {/* My Quote */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">My Quote</h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Pickup Address" value={booking.pickupAddress} />
                <Field label="Destination Address" value={booking.destinationAddress} />
                <Field label="Estimated Duration" value={`${booking.durationHours} Hours`} />
                <Field label="Estimated Price" value={`${booking.priceFrom}+`} />
                <Field label="Job Type" value={booking.jobType} />
                <Field label="Quote Status" value={booking.status} />
              </dl>
            </div>

            {/* Booking Status tracker */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">Booking Status</h2>
              <div className="mt-6 flex items-center justify-between">
                {STATUS_STEPS.map((s, i) => {
                  const currentIndex = STATUS_STEPS.indexOf(booking.status);
                  const done = i <= currentIndex;
                  return (
                    <div key={s} className="flex flex-1 flex-col items-center text-center">
                      <div
                        className={`h-3 w-3 rounded-full ${done ? "bg-navy-900" : "bg-slate-200"}`}
                      />
                      <p
                        className={`mt-2 text-xs ${done ? "font-semibold text-slate-900" : "text-slate-400"}`}
                      >
                        {s}
                      </p>
                      {i < STATUS_STEPS.length - 1 && (
                        <div
                          className={`absolute mt-1.5 h-px w-full translate-x-1/2 ${
                            i < currentIndex ? "bg-navy-900" : "bg-slate-200"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact info */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">Contact Information</h2>
                {!editing && (
                  <button
                    onClick={() => setEditing(true)}
                    className="text-sm font-semibold text-navy-900 hover:underline"
                  >
                    Edit
                  </button>
                )}
              </div>

              {editing ? (
                <div className="mt-4 space-y-3">
                  <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
                  <input value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
                  <div className="flex gap-3">
                    <button
                      onClick={() => setEditing(false)}
                      className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveContact}
                      className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                  <Field label="Name" value={booking.contact.name || "—"} />
                  <Field label="Email Address" value={booking.contact.email || "—"} />
                  <Field label="Mobile Number" value={booking.contact.phone || "—"} />
                </dl>
              )}
            </div>

            {/* Future placeholder sections */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {FUTURE_CARDS.map((c) => (
                <div
                  key={c.label}
                  className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-slate-400"
                >
                  <p className="text-xl">{c.icon}</p>
                  <p className="mt-2 text-sm font-medium">{c.label}</p>
                  <p className="mt-0.5 text-xs">Coming soon</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</dt>
      <dd className="mt-1 text-slate-900">{value}</dd>
    </div>
  );
}
