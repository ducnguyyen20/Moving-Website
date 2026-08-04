import Header from "@/components/Header";
import ReviewsCarousel from "@/components/ReviewsCarousel";

const PLATFORMS = ["Google Reviews", "Trustpilot", "ProductReview", "Word of Mouth"];

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Reviews</h1>
        <p className="mt-3 text-slate-500">What customers say after moving with us.</p>

        <div className="mt-12">
          <ReviewsCarousel />
        </div>

        <div className="mt-14 border-t border-slate-100 pt-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            As seen on
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {PLATFORMS.map((p) => (
              <span
                key={p}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600"
              >
                ⭐ {p}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-md text-xs text-slate-400">
            Reviews above are placeholders. Connecting the Google Business Profile API (or a
            widget like EmbedSocial/Trustpilot&apos;s embed) will replace these with live reviews —
            needs a Google Business Profile API key/OAuth setup to wire up.
          </p>
        </div>
      </section>
    </main>
  );
}
