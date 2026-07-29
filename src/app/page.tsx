import Header from "@/components/Header";
import HeroQuoteForm from "@/components/HeroQuoteForm";

const BADGES = [
  { icon: "🛡️", label: "Fully Insured" },
  { icon: "🏢", label: "Residential & Commercial" },
  { icon: "💲", label: "Transparent Pricing" },
  { icon: "📍", label: "Melbourne Wide" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Header />

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-start">
        <div>
          <h1 className="text-5xl font-bold leading-tight text-slate-900 md:text-6xl">
            Moving Made
            <br />
            Simple.
          </h1>
          <p className="mt-6 max-w-md text-lg text-slate-500">
            Get an instant moving estimate in under 60 seconds. Residential, commercial, or
            removal — we&apos;ll point you to the right next step.
          </p>

          <div className="mt-8 flex h-48 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 text-slate-400">
            🚚 Hero graphic / illustration goes here
          </div>
        </div>

        <HeroQuoteForm />
      </section>

      <section id="services" className="border-t border-slate-100">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {BADGES.map((b) => (
            <div key={b.label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-lg">
                {b.icon}
              </span>
              <span className="font-medium text-slate-700">{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-10 text-slate-500">
        0416 606 719 · theloadlounge@gmail.com
      </section>
    </main>
  );
}
