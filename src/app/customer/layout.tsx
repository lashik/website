import Link from "next/link";

export const dynamic = "force-dynamic";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-mp-canvas">
      <header className="border-b border-mp-border bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/customer" className="font-semibold text-mp-charcoal">
            MyPlanzo
          </Link>
          <nav className="flex flex-wrap gap-3 text-sm">
            <Link href="/customer/browse" className="text-mp-muted hover:text-mp-charcoal">
              Browse
            </Link>
            <Link href="/customer/shortlist" className="text-mp-muted hover:text-mp-charcoal">
              Shortlist
            </Link>
            <Link href="/customer/bookings" className="text-mp-muted hover:text-mp-charcoal">
              Bookings
            </Link>
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="text-mp-logout font-medium">
                Log out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
