"use client";

import { useId, useState } from "react";
import { searchSuburbs, Suburb } from "@/lib/suburbs";

interface Props {
  label: string;
  streetValue: string;
  onStreetChange: (v: string) => void;
  suburbValue: string;
  onSuburbSelect: (suburb: Suburb) => void;
  placeholder: string;
}

export default function AddressAutocomplete({
  label,
  streetValue,
  onStreetChange,
  suburbValue,
  onSuburbSelect,
  placeholder,
}: Props) {
  const [query, setQuery] = useState(suburbValue);
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const listId = useId();

  const results = searchSuburbs(query);
  const isValid = suburbValue.length > 0;
  const showError = touched && !isValid;

  return (
    <div>
      <label className="mb-2 flex items-center gap-1.5 font-semibold text-slate-900">
        <span aria-hidden>📍</span> {label}
      </label>

      <input
        type="text"
        value={streetValue}
        onChange={(e) => onStreetChange(e.target.value)}
        placeholder={placeholder}
        className="mb-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-700 placeholder:text-slate-400 focus:border-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-100"
      />

      <div className="relative">
        <input
          type="text"
          value={query}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTouched(true);
            setTimeout(() => setOpen(false), 120);
          }}
          placeholder="Start typing a suburb (e.g. Richmond)"
          className={`w-full rounded-lg border px-4 py-3 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
            showError
              ? "border-red-300 focus:ring-red-100"
              : "border-slate-200 focus:border-navy-400 focus:ring-navy-100"
          }`}
        />

        {open && results.length > 0 && (
          <ul
            id={listId}
            className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
          >
            {results.map((s) => (
              <li key={`${s.suburb}-${s.postcode}`}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    const label = `${s.suburb} VIC ${s.postcode}`;
                    setQuery(label);
                    onSuburbSelect(s);
                    setTouched(true);
                    setOpen(false);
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

      {showError && (
        <p className="mt-1.5 text-sm text-red-600">
          Pick a suburb from the list so we can validate the address.
        </p>
      )}
    </div>
  );
}
