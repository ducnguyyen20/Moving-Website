import Header from "@/components/Header";
import InstantQuoteSection from "@/components/InstantQuoteSection";

const SERVICES = [
  {
    title: "Residential",
    description:
      "Home and apartment moves across Melbourne, including packing, transport and unpacking.",
    icon: "🏠",
  },
  {
    title: "Commercial",
    description:
      "Office relocations, warehouse moves, retail fit-outs and ongoing commercial moving solutions.",
    icon: "🏢",
  },
  {
    title: "Furniture Removal",
    description:
      "Single-item deliveries, furniture collection, disposal, Marketplace pickups and oversized item transport.",
    icon: "🛋️",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Services</h1>
        <p className="mx-auto mt-3 max-w-lg text-slate-500">
          Three ways we help Melbourne move — pick what fits, or ask if you&apos;re not sure.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-slate-200 p-8 text-left transition hover:border-navy-400 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-2xl">
                {s.icon}
              </span>
              <h2 className="mt-5 text-xl font-semibold text-slate-900">{s.title}</h2>
              <p className="mt-2 text-slate-500">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <InstantQuoteSection />
    </main>
  );
}
