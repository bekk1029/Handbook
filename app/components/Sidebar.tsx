"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, BookOpen, ClipboardList, PlusCircle, Wrench } from "lucide-react";

const nav = [
  { href: "/",        label: "Dashboard", icon: LayoutDashboard },
  { href: "/runbook", label: "Runbook",   icon: BookOpen },
  { href: "/cases",   label: "Cases",     icon: ClipboardList },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col w-[220px] min-h-screen bg-white border-r border-slate-100 shrink-0 shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-100">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-600 shadow-sm shadow-indigo-200">
          <Wrench className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-slate-800 text-sm font-bold leading-none">IT Support</p>
          <p className="text-slate-400 text-[10px] mt-0.5 font-medium">Handbook v2</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-0.5">
        <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-widest px-3 mb-3">
          Menu
        </p>
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                active
                  ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Add case */}
      <div className="px-3 pb-5 space-y-2">
        <Link
          href="/cases/new"
          className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm font-semibold bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-200"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          Шинэ case
        </Link>
        <div className="px-3 py-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600">Б</div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700 truncate">IT Support</p>
              <p className="text-[10px] text-slate-400">Online</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
