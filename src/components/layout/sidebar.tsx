"use client";

import { PanelLeftClose } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/store/ui-store";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <div className="space-y-6">
        <div className="space-y-4">
          <Badge variant="info" className="w-fit">
            Founder OS
          </Badge>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">Hextech CRM</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              One calm surface for sales, delivery, content, ideas, and AI-assisted execution.
            </p>
          </div>
        </div>
        <nav className="space-y-1.5">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "group flex items-start gap-3 rounded-[20px] px-3.5 py-3 transition",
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
      <div className="rounded-[20px] bg-slate-950 p-4 text-white">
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
    </>
  );
}

export function Sidebar() {
  const mobileNavOpen = useUiStore((state) => state.mobileNavOpen);
  const setMobileNavOpen = useUiStore((state) => state.setMobileNavOpen);

  return (
    <>
      <aside className="hidden w-[268px] shrink-0 flex-col justify-between rounded-[28px] border border-white/60 bg-white/75 p-4 shadow-[0_30px_100px_-40px_rgba(15,23,42,0.45)] backdrop-blur lg:flex">
        <SidebarContent />
      </aside>
      <Dialog open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <DialogContent className="left-0 top-0 h-screen w-[min(88vw,340px)] translate-x-0 translate-y-0 rounded-none rounded-r-[28px] p-0">
          <div className="flex h-full flex-col justify-between p-4">
            <DialogHeader className="mb-0 flex-row items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <DialogTitle>Navigation</DialogTitle>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <PanelLeftClose className="size-4" />
                <span className="sr-only">Close navigation</span>
              </button>
            </DialogHeader>
            <SidebarContent onNavigate={() => setMobileNavOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
