import { ReactNode, Suspense } from "react";

import { AuthGate } from "@/features/auth";
import Loading from "@/app/loading";

export default function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <AuthGate>
        <aside>Sidebar</aside>
        <main>{children}</main>
      </AuthGate>
    </Suspense>
  );
}
