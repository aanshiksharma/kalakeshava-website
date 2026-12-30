import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import { LoginForm, GoogleAuthButton } from "@/features/auth";
import {
  Field,
  FieldDescription,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";

export function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <FieldSet className="w-full max-w-sm">
        <FieldLegend className="md:text-3xl! text-4xl! text-center font-semibold tracking-tight">
          Welcome back
        </FieldLegend>
        <FieldDescription className="text-center">
          Sign in to access your dashboard.
        </FieldDescription>

        <LoginForm />

        <FieldSeparator>OR</FieldSeparator>

        <Field>
          <GoogleAuthButton />
        </Field>

        {/* Back Button */}
        <Field>
          <Button type="button" variant="ghost" className="w-full" asChild>
            <Link href="/">
              <ArrowLeft />
              Back to Website
            </Link>
          </Button>
        </Field>
      </FieldSet>
    </main>
  );
}
