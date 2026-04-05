"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { VendorVerificationStatus } from "@prisma/client";

export function VendorVerifyButtons({
  vendorUserId,
  status,
}: {
  vendorUserId: string;
  status: VendorVerificationStatus;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function setStatus(next: VendorVerificationStatus) {
    setLoading(next);
    try {
      const res = await fetch(`/api/admin/vendors/${vendorUserId}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      if (res.ok) router.refresh();
    } finally {
      setLoading(null);
    }
  }

  if (status === "ACTIVE") {
    return (
      <p className="text-xs text-emerald-700 bg-emerald-50 rounded-md px-2 py-1">Approved</p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        disabled={loading !== null}
        onClick={() => setStatus("ACTIVE")}
        className="rounded-lg bg-mp-charcoal py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {loading === "ACTIVE" ? "Saving…" : "Approve vendor"}
      </button>
      <button
        type="button"
        disabled={loading !== null}
        onClick={() => setStatus("REJECTED")}
        className="rounded-lg border border-mp-border py-2 text-sm font-medium text-mp-charcoal disabled:opacity-50"
      >
        {loading === "REJECTED" ? "Saving…" : "Reject"}
      </button>
    </div>
  );
}
