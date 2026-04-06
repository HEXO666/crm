"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-80 shrink-0 flex-col justify-between rounded-[32px] border border-white/60 bg-white/75 p-5 shadow-[0_30px_100px_-40px_rgba(15,23,42,0.45)] backdrop-blur xl:flex">
      <div className="space-y-8">
        <div className="space-y-4">
          <Badge variant="info" className="w-fit">
            Founder OS
          </Badge>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Hextech CRM
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              One calm surface for sales, delivery, content, ideas, and AI-assisted execution.
            </p>
          </div>
        </div>
        <nav className="space-y-2">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-start gap-3 rounded-[24px] px-4 py-3 transition",
                  active
                    ? "bg-slate-950 text-white shadow-lg shadow-slate-950/15"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 rounded-2xl p-2",
                    active ? "bg-white/10" : "bg-slate-100 text-slate-700",
                  )}
                >
                  <item.icon className="size-4" />
                </span>
                <span className="space-y-1">
                  <span className="block text-sm font-medium">{item.title}</span>
                  <span
                    className={cn(
                      "block text-xs leading-5",
                      active ? "text-slate-300" : "text-slate-400",
                    )}
                  >
                    {item.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="rounded-[24px] bg-slate-950 p-4 text-white">
        <div className="flex items-center gap-3">
          <Avatar className="border border-white/10">
            <AvatarFallback>Salah Eddine</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">Salah Eddine</p>
            <p className="text-xs text-slate-300">Founder workspace</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
