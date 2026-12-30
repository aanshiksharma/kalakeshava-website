// The to be implemented code is commented and prototype code has currently been implemented

import { redirect } from "next/navigation";
import { ReactNode } from "react";
// import { createClient } from "@/lib/supabase/server";

// Simulation Promise
const waitSeconds = (n: number) =>
  new Promise((resolve, reject) => {
    if (n > 5)
      setTimeout(() => {
        reject(`Cannot wait for 5+ seconds!`);
      }, 2000);
    else
      setTimeout(() => {
        resolve(`Done after ${n} seconds!`);
      }, n * 1000);
  }).catch(() => null);

export async function AuthGate({ children }: { children: ReactNode }) {
  // const supabase = await createClient();

  // const { data, error } = await supabase.auth.getClaims();

  // if (error || !data?.claims) {
  //   redirect("/admin/login");
  // }

  const value = await waitSeconds(1);

  if (!value) redirect("/admin/login");

  return children;
}
