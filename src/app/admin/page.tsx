import { AdminHeader } from "@/components/admin/AdminHeader";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [customers, vendors, bookings, payments] = await Promise.all([
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.user.count({ where: { role: "VENDOR" } }),
    prisma.booking.count(),
    prisma.payment.aggregate({ _sum: { amountPaise: true } }),
  ]);

  const revenue = (payments._sum.amountPaise ?? 0) / 100;

  return (
    <>
      <AdminHeader title="Dashboard" subtitle="Welcome back, Admin" />
      <section className="space-y-6">
        <div>
          <h2 className="text-sm font-medium text-mp-muted mb-3">Platform snapshot</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Customers", value: customers },
              { label: "Vendors", value: vendors },
              { label: "Bookings", value: bookings },
              { label: "Gross payments (₹)", value: revenue.toFixed(2) },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-[var(--radius-mp-card)] bg-mp-card p-5 shadow-[var(--shadow-mp-card)]"
              >
                <p className="text-xs font-medium text-mp-muted">{c.label}</p>
                <p className="mt-2 text-2xl font-semibold text-mp-charcoal">{c.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[var(--radius-mp-card)] bg-mp-card p-6 shadow-[var(--shadow-mp-card)] min-h-[280px]">
            <h3 className="text-sm font-semibold text-mp-charcoal">Revenue overview</h3>
            <p className="mt-8 text-center text-sm text-mp-muted">
              Chart placeholder — wire to monthly aggregates when data grows.
            </p>
          </div>
          <div className="rounded-[var(--radius-mp-card)] bg-mp-card p-6 shadow-[var(--shadow-mp-card)] min-h-[280px]">
            <h3 className="text-sm font-semibold text-mp-charcoal">Bookings trend</h3>
            <p className="mt-8 text-center text-sm text-mp-muted">
              Area chart placeholder — matches Dashboard.png layout intent.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
