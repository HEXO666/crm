"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  company: z.string().min(2, "Company is required"),
  contact: z.string().min(2, "Contact is required"),
  email: z.string().email(),
  painPoint: z.string().min(12, "Give enough context for qualification"),
});

type FormValues = z.infer<typeof schema>;

export function LeadCaptureForm() {
  const router = useRouter();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      company: "",
      contact: "",
      email: "",
      painPoint: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const response = await fetch("/api/workspace/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          entity: "lead",
          payload: values,
        }),
      });

      const json = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(json.error ?? "Could not create lead");
      }

      return json;
    },
    onSuccess: (_, values) => {
      toast.success("Lead created", {
        description: `${values.company} is now part of your pipeline.`,
      });
      form.reset();
      router.refresh();
    },
    onError: (error) => {
      toast.error("Lead could not be saved", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  const onSubmit = (values: FormValues) => mutation.mutate(values);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Add Lead</CardTitle>
        <CardDescription>
          Use the same validation shape you can wire to a server action or Supabase insert later.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" {...form.register("company")} />
              {form.formState.errors.company ? (
                <p className="text-xs text-rose-600">
                  {form.formState.errors.company.message}
                </p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact">Contact</Label>
              <Input id="contact" {...form.register("contact")} />
              {form.formState.errors.contact ? (
                <p className="text-xs text-rose-600">
                  {form.formState.errors.contact.message}
                </p>
              ) : null}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...form.register("email")} />
            {form.formState.errors.email ? (
              <p className="text-xs text-rose-600">
                {form.formState.errors.email.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="painPoint">Pain point</Label>
            <Textarea id="painPoint" {...form.register("painPoint")} />
            {form.formState.errors.painPoint ? (
              <p className="text-xs text-rose-600">
                {form.formState.errors.painPoint.message}
              </p>
            ) : null}
          </div>
          <Button type="submit" className="w-full sm:w-auto">
            {mutation.isPending ? "Saving..." : "Create lead"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
