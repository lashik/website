import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-mp-canvas px-4">
      <h1 className="text-3xl font-semibold text-mp-charcoal">MyPlanzo</h1>
      <p className="text-mp-muted text-center max-w-md">
        Event marketplace — customer, vendor, and admin portals.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/login"
          className="rounded-md bg-mp-charcoal px-5 py-2.5 text-sm font-medium text-white"
        >
          Log in
        </Link>
        <Link
          href="/register"
          className="rounded-md border border-mp-border bg-white px-5 py-2.5 text-sm font-medium text-mp-charcoal"
        >
          Register
        </Link>
        <Link
          href="/admin"
          className="rounded-md border border-mp-border bg-mp-panel px-5 py-2.5 text-sm font-medium text-mp-charcoal"
        >
          Admin
        </Link>
      </div>
    </main>
  );
}
