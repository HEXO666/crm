import { LockKeyhole, ShieldCheck } from "lucide-react";

import { signInAction, signUpAction } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { env, isSupabaseConfigured } from "@/lib/env";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.24),_transparent_24%),linear-gradient(180deg,_#f8fafc_0%,_#e2e8f0_100%)] px-4 py-12">
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm text-slate-600 shadow-sm">
            <ShieldCheck className="size-4 text-sky-600" />
            Private founder workspace
          </div>
          <div className="space-y-4">
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-slate-950">
              Run your agency from one disciplined, calm operating system.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-500">
              CRM, client intelligence, delivery visibility, content planning, automation archives,
              SaaS opportunity capture, and a secure AI copilot in one workspace.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Secure Supabase auth and row-level security",
              "Tool-based DeepSeek copilot on the server",
              "Structured modules for daily founder execution",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[28px] border border-white/60 bg-white/80 p-4 text-sm leading-6 text-slate-600 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <Card className="border-white/70 bg-white/88">
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>
              Use Supabase Auth email/password once your environment keys are in place.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form action={signInAction} className="space-y-4">
              <Input name="email" type="email" placeholder="founder@hextech.com" />
              <Input name="password" type="password" placeholder="Your password" />
              <Button className="w-full" type="submit">
                <LockKeyhole className="size-4" />
                Enter workspace
              </Button>
            </form>
            <form action={signUpAction} className="space-y-4 rounded-[24px] border border-slate-200 p-4">
              <p className="text-sm font-medium text-slate-900">Create founder account</p>
              <Input name="full_name" type="text" placeholder="Your full name" />
              <Input name="email" type="email" placeholder="founder@hextech.com" />
              <Input name="password" type="password" placeholder="Create a password" />
              <Button className="w-full" variant="secondary" type="submit">
                Create account
              </Button>
            </form>
            <div className="rounded-[24px] bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              <p className="font-medium text-slate-900">Environment status</p>
              <p className="mt-2">
                Supabase ready: <strong>{isSupabaseConfigured ? "Yes" : "Not yet"}</strong>
              </p>
              <p className="mt-2 text-xs text-slate-500">
                App URL: {env.NEXT_PUBLIC_APP_URL}
              </p>
            </div>
            <p className="text-sm text-slate-500">
              This workspace is private. Sign in or create your founder account to continue.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
