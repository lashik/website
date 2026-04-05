"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { BookingStatus } from "@prisma/client";

export function BookingActions({
  bookingId,
  status,
}: {
  bookingId: string;
  status: BookingStatus;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function pay() {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMsg(data.error || "Payment start failed");
        return;
      }
      if (data.mode === "mock") {
        await fetch("/api/payments/mock-capture", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookingId }),
        });
        setMsg("Mock payment captured (dev).");
      } else {
        setMsg(`Use Razorpay checkout with order ${data.orderId}`);
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  if (status === "CONFIRMED") {
    return (
      <div className="pt-2 space-y-2">
        <button
          type="button"
          onClick={pay}
          disabled={loading}
          className="rounded-md bg-mp-charcoal px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {loading ? "Processing…" : "Pay now"}
        </button>
        {msg ? <p className="text-xs text-mp-muted">{msg}</p> : null}
      </div>
    );
  }

  return null;
}
