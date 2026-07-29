"use client";

import { useMemo, useState } from "react";
import AddressAutocomplete from "./AddressAutocomplete";
import { Suburb } from "@/lib/suburbs";
import { estimateInventory, PROPERTY_LABELS, PropertyDetails } from "@/lib/inventory";
import { estimateJob } from "@/lib/pricing";

const TOTAL_STEPS = 5;

const PROPERTY_TYPES: PropertyDetails["propertyType"][] = ["studio", "1br", "2br", "3br", "4br+"];

function ProgressBar({ step }: { step: number }) {
  return (
    <div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-navy-900 transition-all"
          style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-slate-500">
        Step {step} of {TOTAL_STEPS}
      </p>
    </div>
  );
}

export default function QuoteWizard() {
  const [step, setStep] = useState(1);

  // Step 1 — addresses
  const [pickupStreet, setPickupStreet] = useState("");
  const [pickupSuburb, setPickupSuburb] = useState<Suburb | null>(null);
  const [destStreet, setDestStreet] = useState("");
  const [destSuburb, setDestSuburb] = useState<Suburb | null>(null);

  // Step 2 — property details
  const [propertyType, setPropertyType] = useState<PropertyDetails["propertyType"]>("2br");
  const [bathrooms, setBathrooms] = useState(1);

  // Step 3 — inventory (starts from the rules-based estimate, user can remove items)
  const [inventory, setInventory] = useState<string[]>([]);

  const distanceKm = useMemo(() => {
    if (!pickupSuburb || !destSuburb) return 0;
    const diff = Math.abs(pickupSuburb.distanceFromCbdKm - destSuburb.distanceFromCbdKm);
    return Math.max(2, Math.round((diff + 2) * 10) / 10); // never show an unrealistic 0km move
  }, [pickupSuburb, destSuburb]);

  const estimate = useMemo(
    () => estimateJob({ propertyType, bathrooms }, distanceKm),
    [propertyType, bathrooms, distanceKm]
  );

  const step1Valid = pickupStreet.trim().length > 0 && !!pickupSuburb && destStreet.trim().length > 0 && !!destSuburb;

  function goToStep3() {
    setInventory(estimateInventory({ propertyType, bathrooms }));
    setStep(3);
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <ProgressBar step={step} />

      {step === 1 && (
        <div className="mt-8">
          <h1 className="text-4xl font-bold text-slate-900">Where are you moving?</h1>
          <p className="mt-2 text-slate-500">Enter your pickup and destination addresses.</p>

          <div className="mt-8 space-y-6">
            <AddressAutocomplete
              label="Pickup Address"
              placeholder="e.g. 123 Collins St"
              streetValue={pickupStreet}
              onStreetChange={setPickupStreet}
              suburbValue={pickupSuburb ? `${pickupSuburb.suburb} VIC ${pickupSuburb.postcode}` : ""}
              onSuburbSelect={setPickupSuburb}
            />

            <div className="flex justify-center">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-50 text-navy-900">
                ↓
              </span>
            </div>

            <AddressAutocomplete
              label="Destination Address"
              placeholder="e.g. 456 Chapel St"
              streetValue={destStreet}
              onStreetChange={setDestStreet}
              suburbValue={destSuburb ? `${destSuburb.suburb} VIC ${destSuburb.postcode}` : ""}
              onSuburbSelect={setDestSuburb}
            />
          </div>

          <button
            disabled={!step1Valid}
            onClick={() => setStep(2)}
            className="mt-8 w-full rounded-lg bg-navy-900 py-4 font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-8">
          <h1 className="text-4xl font-bold text-slate-900">What are you moving?</h1>
          <p className="mt-2 text-slate-500">This helps us estimate your items and crew size.</p>

          <div className="mt-8">
            <label className="mb-2 block font-semibold text-slate-900">Property type</label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setPropertyType(type)}
                  className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                    propertyType === type
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-slate-200 text-slate-700 hover:border-navy-400"
                  }`}
                >
                  {PROPERTY_LABELS[type]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block font-semibold text-slate-900">Bathrooms</label>
            <div className="flex gap-3">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  onClick={() => setBathrooms(n)}
                  className={`h-11 w-11 rounded-lg border font-medium transition ${
                    bathrooms === n
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-slate-200 text-slate-700 hover:border-navy-400"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="rounded-lg border border-slate-200 px-5 py-4 font-semibold text-slate-700"
            >
              Back
            </button>
            <button
              onClick={goToStep3}
              className="flex-1 rounded-lg bg-navy-900 py-4 font-semibold text-white transition hover:bg-navy-800"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-8">
          <h1 className="text-4xl font-bold text-slate-900">Review your inventory</h1>
          <p className="mt-2 text-slate-500">Adjust items to improve your estimate accuracy.</p>

          <div className="mt-6 flex items-center gap-4 rounded-xl bg-navy-50 p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-navy-900">
              🏠
            </span>
            <div>
              <p className="font-semibold text-slate-900">{PROPERTY_LABELS[propertyType]}</p>
              <p className="text-sm text-slate-500">
                {bathrooms} Bathroom{bathrooms > 1 ? "s" : ""} · {distanceKm} km · ~
                {Math.round((distanceKm / 30) * 60)} min drive
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {inventory.map((item, i) => (
              <li
                key={item}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3.5"
              >
                <span className="text-slate-700">{item}</span>
                <button
                  aria-label={`Remove ${item}`}
                  onClick={() => setInventory((prev) => prev.filter((_, idx) => idx !== i))}
                  className="text-slate-400 hover:text-red-500"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="rounded-lg border border-slate-200 px-5 py-4 font-semibold text-slate-700"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              className="flex-1 rounded-lg bg-navy-900 py-4 font-semibold text-white transition hover:bg-navy-800"
            >
              Get my estimate
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="mt-8">
          <h1 className="text-4xl font-bold text-slate-900">Your estimate</h1>
          <p className="mt-2 text-slate-500">Here&apos;s what we&apos;ve calculated for your move.</p>

          <div className="mt-6 rounded-2xl bg-navy-900 p-8 text-center text-white">
            <p className="flex items-center justify-center gap-2 text-navy-100">
              <span aria-hidden>$</span> Estimated Price
            </p>
            <p className="mt-2 text-5xl font-bold">${estimate.priceFrom}+</p>
            <p className="mt-3 text-sm text-navy-100">
              +${estimate.overagePer15Min} per additional 15 min beyond the estimated duration
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <Row icon="🏠" label="Estimated Property" value={PROPERTY_LABELS[propertyType]} />
            <Row icon="👥" label="Crew" value={`${estimate.crew} Movers`} />
            <Row icon="🚚" label="Truck" value={estimate.truck} />
            <Row icon="⏱" label="Estimated Duration" value={`${estimate.durationHours} Hours`} />
            <Row icon="📍" label="Distance" value={`${estimate.distanceKm} km`} />

            <div className="rounded-lg border border-slate-200 p-5">
              <p className="mb-3 text-xs font-semibold tracking-wide text-slate-400">
                ESTIMATED INVENTORY
              </p>
              <div className="flex flex-wrap gap-2">
                {inventory.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => setStep(3)}
              className="rounded-lg border border-slate-200 px-5 py-4 font-semibold text-slate-700"
            >
              Back
            </button>
            <button
              onClick={() => setStep(5)}
              className="flex-1 rounded-lg bg-navy-900 py-4 font-semibold text-white transition hover:bg-navy-800"
            >
              Book this move
            </button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="mt-8 rounded-2xl border border-slate-200 p-8 text-center">
          <p className="text-3xl">✅</p>
          <h1 className="mt-3 text-2xl font-bold text-slate-900">Thanks — we&apos;ve got it.</h1>
          <p className="mt-2 text-slate-500">
            This is where account creation / booking confirmation goes next. For now, this
            confirms the full quote flow works end to end.
          </p>
        </div>
      )}
    </div>
  );
}

function Row({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 px-5 py-4">
      <span className="flex items-center gap-2 text-slate-500">
        <span aria-hidden>{icon}</span> {label}
      </span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}
