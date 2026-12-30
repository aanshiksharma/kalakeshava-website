import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-svh flex flex-col items-center justify-center gap-6">
      <h1 className="text-[20vw] leading-none">404</h1>
      <p>The page you are looking for does not exist</p>

      <Link href="/">Home</Link>
    </main>
  );
}
