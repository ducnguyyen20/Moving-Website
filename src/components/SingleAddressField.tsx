"use client";

import { useId, useMemo, useState } from "react";
import { searchSuburbs, Suburb } from "@/lib/suburbs";

export interface ParsedAddress {
  street: string;
  suburb: string;
  state: "VIC";
  postcode: string;
  fullAddress: string;
}

interface Props {
  label: string;
  placeholder: string;
  value: ParsedAddress | null;
  onChange: (address: ParsedAddress | null) => void;
}

// Single-field address autocomplete standing in for the Google Places Autocomplete API.
//
// Real version: call the Places Autocomplete + Place Details endpoints as the user types, and
// parse the returned address_components into street/suburb/state/postcode. This component's
// props (value / onChange giving a ParsedAddress) are designed so swapping the data source
// underneath is the only change needed — nothing that consumes ParsedAddress has to change.
export default function SingleAddressField({ label, placeholder, value, onChange }: Props) {
  const [text, setText] = useState(value?.fullAddress ?? "");
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const listId = useId();

  // Match the suburb-looking tail of whatever's been typed so far.
  const suggestions = useMemo(() => {
    const parts = text.split(",");
    const suburbGuess = parts.length > 1 ? parts[parts.length - 1] : text;
    return searchSuburbs(suburbGuess);
  }, [text]);

  function selectSuburb(s: Suburb) {
    const streetPart = text.includes(",") ? text.split(",")[0].trim() : text.trim();
    const full = `${streetPart}, ${s.suburb} VIC ${s.postcode}`;
    setText(full);
    onChange({ street: streetPart, suburb: s.suburb, state: "VIC", postcode: s.postcode, fullAddress: full });
    setOpen(false);
    setTouched(true);
  }

  const showError = touched && !value;

  return (
    <div>
      <label className="mb-2 flex items-center gap-1.5 font-semibold text-slate-900">
        <span aria-hidden>📍</span> {label}
      </label>

      <div className="relative">
        <input
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            onChange(null);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTouched(true);
            setTimeout(() => setOpen(false), 120);
          }}
          placeholder={placeholder}
          className={`w-full rounded-lg border px-4 py-3 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
            showError
              ? "border-red-300 focus:ring-red-100"
              : "border-slate-200 focus:border-navy-400 focus:ring-navy-100"
          }`}
        />

        {open && suggestions.length > 0 && (
          <ul
            id={listId}
            className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg"
          >
            {suggestions.map((s) => (
              <li key={`${s.suburb}-${s.postcode}`}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectSuburb(s);
                  }}
                  className="block w-full px-4 py-2.5 text-left text-slate-700 hover:bg-navy-50"
                >
                  {text.includes(",") ? text.split(",")[0].trim() + ", " : ""}
                  {s.suburb} <span className="text-slate-400">VIC {s.postcode}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showError && (
        <p className="mt-1.5 text-sm text-red-600">
          Select a suggested address so we can validate street, suburb, state and postcode.
        </p>
      )}
    </div>
  );
}
