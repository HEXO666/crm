"use client";

import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn, initials } from "@/lib/utils";

export function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      className={cn(
        "relative flex size-10 shrink-0 overflow-hidden rounded-full bg-slate-100",
        className,
      )}
      {...props}
    />
  );
}

export function AvatarImage(
  props: React.ComponentProps<typeof AvatarPrimitive.Image>,
) {
  return <AvatarPrimitive.Image className="aspect-square size-full" {...props} />;
}

export function AvatarFallback({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  const label =
    typeof children === "string" && children.length > 2 ? initials(children) : children;

  return (
    <AvatarPrimitive.Fallback
      className={cn(
        "flex size-full items-center justify-center bg-slate-100 text-sm font-medium text-slate-700",
        className,
      )}
      {...props}
    >
      {label}
    </AvatarPrimitive.Fallback>
  );
}
