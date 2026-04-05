"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function BookingRequestForm({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [eventDetails, setEventDetails] = useState("");
  const [amount, setAmount] = useState("50000");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId,
          eventDetails,
          amountPaise: Math.round(Number(amount) * 100) || 0,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed");
        return;
      }
      router.push(`/customer/bookings/${data.booking.id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 border-t border-mp-border pt-4">
      <h2 className="text-sm font-semibold text-mp-charcoal">Request booking</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <label className="text-xs font-medium text-mp-muted">Event details</label>
        <textarea
          required
          value={eventDetails}
          onChange={(e) => setEventDetails(e.target.value)}
          className="mt-1 w-full rounded-md border border-mp-border px-3 py-2 text-sm"
          rows={3}
        />
      </div>
      <div>
        <label className="text-xs font-medium text-mp-muted">Offer amount (INR)</label>
        <input
          type="number"
          min={1}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="mt-1 w-full rounded-md border border-mp-border px-3 py-2 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-mp-charcoal px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
