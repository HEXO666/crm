"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { navigation } from "@/lib/navigation";
import { useUiStore } from "@/store/ui-store";

export function CommandPalette() {
  const router = useRouter();
  const commandOpen = useUiStore((state) => state.commandOpen);
  const setCommandOpen = useUiStore((state) => state.setCommandOpen);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(!commandOpen);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, setCommandOpen]);

  return (
    <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
      <DialogContent className="overflow-hidden p-0">
        <Command>
          <CommandInput placeholder="Jump to a workspace area or start an action" />
          <CommandList className="max-h-[420px] overflow-y-auto p-2">
            <CommandEmpty className="px-4 py-8 text-sm text-slate-500">
              No matching workspace item.
            </CommandEmpty>
            <CommandGroup heading="Navigation" className="px-2 py-2 text-xs text-slate-400">
              {navigation.map((item) => (
                <CommandItem
                  key={item.href}
                  onSelect={() => {
                    router.push(item.href);
                    setCommandOpen(false);
                  }}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 text-sm text-slate-700 outline-none data-[selected=true]:bg-slate-100"
                >
                  <item.icon className="size-4 text-slate-500" />
                  <div>
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.description}</p>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
