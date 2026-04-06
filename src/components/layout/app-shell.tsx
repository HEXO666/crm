import { CommandPalette } from "@/components/layout/command-palette";
import { QuickAddDialog } from "@/components/layout/quick-add-dialog";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(125,211,252,0.35),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(250,204,21,0.16),_transparent_26%),linear-gradient(180deg,_#f7f8fc_0%,_#eef2ff_100%)] px-3 py-3 sm:px-4 sm:py-4 lg:px-5 lg:py-5">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1440px] gap-3 lg:gap-4">
        <Sidebar />
        <div className="flex min-h-full min-w-0 flex-1 flex-col rounded-[28px] border border-white/60 bg-[rgba(247,248,252,0.78)] px-4 sm:px-5 lg:px-6">
          <Topbar />
          <main className="flex-1 py-4 sm:py-5 lg:py-6">{children}</main>
        </div>
      </div>
      <CommandPalette />
      <QuickAddDialog />
    </div>
  );
}
