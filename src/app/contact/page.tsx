"use client";

import { useState } from "react";
import Header from "@/components/Header";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Production: send this to your inbox / CRM (e.g. via a form backend or your own API route).
    setSent(true);
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="mx-auto grid max-w-4xl gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold text-slate-900">Contact</h1>
          <p className="mt-3 text-slate-500">
            Questions, special requests, or anything that&apos;s not a quote — reach us here.
          </p>

          <div className="mt-8 space-y-3 text-slate-700">
            <p>📧 theloadlounge@gmail.com</p>
            <p>📞 0416 606 719</p>
            <p>📍 Melbourne, VIC</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-slate-900">Contact Us</h2>

          {sent ? (
            <div className="mt-4 rounded-xl border border-slate-200 bg-navy-50 p-6 text-slate-700">
              Thanks — we&apos;ve got your message and will get back to you shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <input
                required
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
              />
              <input
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input"
              />
              <textarea
                required
                rows={4}
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="input"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 py-3.5 font-semibold text-white transition hover:bg-navy-800"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
