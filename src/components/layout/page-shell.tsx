"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

export function PageShell({
  eyebrow,
  title,
  description,
  action,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn("space-y-5 md:space-y-6", className)}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-600">
              {eyebrow}
            </p>
          ) : null}
          <div className="space-y-1.5">
            <h1 className="text-[2rem] font-semibold tracking-tight text-slate-950 sm:text-[2.2rem] lg:text-[2.5rem]">
              {title}
            </h1>
            <p className="max-w-3xl text-sm leading-6 text-slate-500 md:text-[15px]">
              {description}
            </p>
          </div>
        </div>
        {action ? <div className="flex flex-wrap items-center gap-2 sm:gap-3">{action}</div> : null}
      </div>
      {children}
    </motion.div>
  );
}
