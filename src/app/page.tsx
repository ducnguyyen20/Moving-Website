import Link from "next/link";
import Header from "@/components/Header";

const TRUST = [
  { icon: "🛡️", label: "Fully Insured" },
  { icon: "🏢", label: "Residential & Commercial" },
  { icon: "💲", label: "Transparent Pricing" },
  { icon: "📍", label: "Melbourne Wide" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="relative overflow-hidden bg-navy-900">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(600px circle at 15% 20%, rgba(99,179,237,0.25), transparent 60%), radial-gradient(500px circle at 85% 80%, rgba(26,115,186,0.3), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:py-36">
          <p className="mb-5 inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm text-navy-100">
            Melbourne removalists · fully insured
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Moving, made simple.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-navy-100/90">
            A calm, professional move from door to door — residential, commercial, or a single
            item. Get a real estimate in under a minute.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/services#instant-quote"
              className="w-full rounded-lg bg-white px-8 py-3.5 font-semibold text-navy-900 transition hover:bg-navy-50 sm:w-auto"
            >
              Get Instant Quote
            </Link>
            <Link
              href="/services"
              className="w-full rounded-lg border border-white/25 px-8 py-3.5 font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {TRUST.map((b) => (
            <div key={b.label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-lg">
                {b.icon}
              </span>
              <span className="text-sm font-medium text-slate-700">{b.label}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
