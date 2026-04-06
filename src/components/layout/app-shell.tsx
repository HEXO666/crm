import { CommandPalette } from "@/components/layout/command-palette";
import { QuickAddDialog } from "@/components/layout/quick-add-dialog";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(125,211,252,0.35),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(250,204,21,0.16),_transparent_26%),linear-gradient(180deg,_#f7f8fc_0%,_#eef2ff_100%)] p-4 md:p-6">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1600px] gap-4 xl:gap-6">
        <Sidebar />
        <div className="flex min-h-full flex-1 flex-col rounded-[36px] border border-white/60 bg-[rgba(247,248,252,0.78)] px-5 md:px-8">
          <Topbar />
          <main className="flex-1 py-6">{children}</main>
        </div>
      </div>
      <CommandPalette />
      <QuickAddDialog />
    </div>
  );
}
