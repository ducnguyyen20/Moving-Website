"use client";

import { useState } from "react";

interface Review {
  name: string;
  suburb: string;
  rating: number;
  text: string;
}

// Placeholder reviews — swap for live data via the Google Business Profile API (or a Reviews
// widget like Trustpilot/EmbedSocial) once that integration is wired up. See note below the
// carousel.
const REVIEWS: Review[] = [
  {
    name: "Sarah T.",
    suburb: "Richmond",
    rating: 5,
    text: "Turned up on time, wrapped everything carefully, and the final price matched the estimate exactly. Couldn't ask for more.",
  },
  {
    name: "James O.",
    suburb: "Brunswick",
    rating: 5,
    text: "Booked an office relocation on short notice and they made it painless. Professional crew, no damage, great communication.",
  },
  {
    name: "Priya K.",
    suburb: "South Yarra",
    rating: 4,
    text: "Smooth move from a 2-bedroom apartment. Only reason it's not five stars is the truck arrived a little later than the window.",
  },
];

export default function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const review = REVIEWS[index];

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div aria-hidden className="text-lg text-amber-400">
          {"★".repeat(review.rating)}
          {"☆".repeat(5 - review.rating)}
        </div>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-700">&quot;{review.text}&quot;</p>
        <p className="mt-5 font-semibold text-slate-900">
          {review.name} <span className="font-normal text-slate-400">· {review.suburb}</span>
        </p>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {REVIEWS.map((r, i) => (
          <button
            key={r.name}
            aria-label={`Show review ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition ${
              i === index ? "bg-navy-900" : "bg-slate-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
