"use client";

// Placeholder "account + booking" store using localStorage.
//
// This stands in for real auth (e.g. Supabase/Auth.js) + a database. Booking This Move calls
// `createOrSignInAccount` then `saveBooking`, and the dashboard reads `getBooking`. Swapping this
// for a real backend later means: replace the bodies of these functions with API calls — nothing
// that reads from this module elsewhere needs to change.

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
}

export type BookingStatus =
  | "Quote Generated"
  | "Under Review"
  | "Approved"
  | "Scheduled"
  | "Completed";

export interface Booking {
  contact: ContactInfo;
  jobType: string;
  pickupAddress: string;
  destinationAddress: string;
  durationHours: number;
  priceFrom: number;
  status: BookingStatus;
}

const KEY = "loadlounge_booking";
const PENDING_KEY = "loadlounge_pending_lead";

export interface PendingLead {
  name: string;
  email: string;
  mobile: string;
  suburb: string;
  jobType: string;
}

export function savePendingLead(lead: PendingLead) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PENDING_KEY, JSON.stringify(lead));
}

export function getPendingLead(): PendingLead | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(PENDING_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as PendingLead;
  } catch {
    return null;
  }
}

export function createOrSignInAccount(contact: ContactInfo) {
  // Real version: look up an account by email/phone, create one if it doesn't exist, start a
  // session. For now we just remember the contact details alongside the booking.
  return contact;
}

export function saveBooking(booking: Booking) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(booking));
}

export function getBooking(): Booking | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Booking;
  } catch {
    return null;
  }
}

export function updateContact(contact: ContactInfo) {
  const booking = getBooking();
  if (!booking) return;
  saveBooking({ ...booking, contact });
}
