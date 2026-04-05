"use client";

import { Bell, Search } from "lucide-react";

type AdminHeaderProps = {
  title: string;
  subtitle?: string;
  breadcrumbs?: string[];
};

export function AdminHeader({ title, subtitle, breadcrumbs }: AdminHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        {breadcrumbs?.length ? (
          <p className="text-xs text-mp-muted mb-1">{breadcrumbs.join(" > ")}</p>
        ) : null}
        <h1 className="text-2xl font-semibold text-mp-charcoal">{title}</h1>
        {subtitle ? <p className="text-sm text-mp-muted mt-0.5">{subtitle}</p> : null}
      </div>
      <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
        <div className="relative min-w-[200px] max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mp-muted" />
          <input
            type="search"
            placeholder="Search"
            className="w-full rounded-full border border-mp-border bg-white py-2.5 pl-10 pr-4 text-sm outline-none ring-mp-charcoal/20 focus:ring-2"
          />
        </div>
        <button
          type="button"
          className="rounded-lg bg-mp-charcoal px-4 py-2.5 text-sm font-medium text-white"
        >
          Export Data
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-mp-border bg-white px-3 py-2">
          <div className="text-right text-xs leading-tight">
            <div className="font-medium text-mp-charcoal">Admin</div>
            <div className="text-mp-muted">MyPlanzo</div>
          </div>
          <div className="size-9 rounded-full bg-mp-border" />
          <button type="button" className="relative p-1 text-mp-charcoal" aria-label="Notifications">
            <Bell className="size-5" />
            <span className="absolute right-0 top-0 size-2 rounded-full bg-mp-logout" />
          </button>
        </div>
      </div>
    </header>
  );
}
