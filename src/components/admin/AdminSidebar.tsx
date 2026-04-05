"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  Cloud,
  UserPlus,
  ChevronRight,
  ChevronDown,
  CalendarDays,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
  children?: { href: string; label: string }[];
};

const nav: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: <LayoutDashboard className="size-5" /> },
  {
    href: "/admin/bookings",
    label: "Bookings",
    icon: <CalendarDays className="size-5" />,
  },
  {
    href: "/admin/users",
    label: "Manage Users",
    icon: <Users className="size-5" />,
    children: [
      { href: "/admin/users/customers", label: "Customers" },
      { href: "/admin/users/professionals", label: "Professionals" },
    ],
  },
  {
    href: "/admin/services",
    label: "Manage Services",
    icon: <FileText className="size-5" />,
  },
  {
    href: "/admin/cms",
    label: "Manage CMS",
    icon: <Cloud className="size-5" />,
  },
  {
    href: "/admin/subadmins",
    label: "Manage Sub Admin",
    icon: <UserPlus className="size-5" />,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col bg-mp-sidebar px-3 py-6">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="size-10 rounded-full bg-mp-border" aria-hidden />
        <span className="text-lg font-semibold text-mp-charcoal">MyPlanzo</span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 text-sm font-medium">
        {nav.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(item.href + "/");
          const hasChildren = !!item.children?.length;

          return (
            <div key={item.href}>
              {hasChildren ? (
                <div
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2.5 text-white",
                    active ? "bg-mp-nav-active" : "text-mp-charcoal",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className={cn(active ? "text-white" : "text-mp-charcoal")}>{item.icon}</span>
                    {item.label}
                  </span>
                  <ChevronDown className="size-4 opacity-80" />
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors",
                    pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
                      ? "bg-mp-nav-active text-white"
                      : "text-mp-charcoal hover:bg-white/60",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        pathname === item.href ||
                          (item.href !== "/admin" && pathname.startsWith(item.href))
                          ? "text-white"
                          : "text-mp-charcoal",
                      )}
                    >
                      {item.icon}
                    </span>
                    {item.label}
                  </span>
                  {!hasChildren && <ChevronRight className="size-4 opacity-50" />}
                </Link>
              )}
              {hasChildren && (
                <ul className="mt-1 space-y-1 border-l border-mp-border/60 pl-4 ml-4">
                  {item.children!.map((ch) => {
                    const childActive = pathname === ch.href || pathname.startsWith(ch.href + "/");
                    return (
                      <li key={ch.href}>
                        <Link
                          href={ch.href}
                          className={cn(
                            "flex items-center gap-2 rounded-full px-3 py-2 text-mp-charcoal",
                            childActive ? "bg-white shadow-sm" : "hover:bg-white/50",
                          )}
                        >
                          <span className="size-1.5 rounded-full bg-mp-charcoal" />
                          {ch.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
      <form action="/api/auth/logout" method="POST" className="mt-4">
        <button
          type="submit"
          className="w-full rounded-xl bg-mp-logout py-3 text-center text-sm font-semibold text-white"
        >
          Log Out
        </button>
      </form>
    </aside>
  );
}
