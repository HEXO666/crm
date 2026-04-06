import { SchemaStatusCard } from "@/components/common/schema-status-card";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { env, isDeepSeekConfigured, isSupabaseConfigured } from "@/lib/env";

const futureIntegrations = [
  { label: "Stripe", ready: Boolean(env.STRIPE_SECRET_KEY) },
  { label: "WhatsApp API", ready: Boolean(env.WHATSAPP_API_KEY) },
  { label: "n8n Webhook Secret", ready: Boolean(env.N8N_WEBHOOK_SECRET) },
];

export default async function SettingsPage() {
  return (
    <PageShell
      eyebrow="Settings"
      title="Infrastructure readiness and extension points"
      description="The app is structured for Supabase MCP workflows, secure AI, and future commercial integrations."
    >
      <SchemaStatusCard />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Core environment</CardTitle>
            <CardDescription>These keys unlock live auth, database, storage, and AI features.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-[24px] bg-slate-50 p-4">
              <p className="text-sm text-slate-600">Supabase connection</p>
              <Badge variant={isSupabaseConfigured ? "success" : "warning"}>
                {isSupabaseConfigured ? "ready" : "missing keys"}
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-[24px] bg-slate-50 p-4">
              <p className="text-sm text-slate-600">DeepSeek API</p>
              <Badge variant={isDeepSeekConfigured ? "success" : "warning"}>
                {isDeepSeekConfigured ? "ready" : "missing key"}
              </Badge>
            </div>
            <div className="rounded-[24px] border border-slate-200 p-4 text-sm text-slate-600">
              <p className="font-medium text-slate-900">App URL</p>
              <p className="mt-2">{env.NEXT_PUBLIC_APP_URL}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Future integrations</CardTitle>
            <CardDescription>
              Placeholder envs are already prepared for later billing, messaging, and automation hooks.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {futureIntegrations.map((integration) => (
              <div
                key={integration.label}
                className="flex items-center justify-between rounded-[24px] bg-slate-50 p-4"
              >
                <p className="text-sm text-slate-600">{integration.label}</p>
                <Badge variant={integration.ready ? "success" : "muted"}>
                  {integration.ready ? "configured" : "placeholder"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Bootstrap checklist</CardTitle>
          <CardDescription>
            These are the last platform steps before the app behaves as a fully live internal system.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600">
            1. Apply the SQL migration in <span className="font-mono text-xs">supabase/migrations/20260406170500_initial_company_os.sql</span>
          </div>
          <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600">
            2. Create your founder account from the sign-in page and log in
          </div>
          <div className="rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600">
            3. Start creating live records with Quick add or the module forms
          </div>
        </CardContent>
      </Card>
    </PageShell>
  );
}
