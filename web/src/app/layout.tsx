import "@/app/globals.css";
import Link from "next/link";
import type { ReactNode } from "react";
import { auth } from "next-auth";

export const metadata = { title: "Stay", description: "Airbnb-style starter" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await auth();
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900">
        <header className="sticky top-0 z-30 border-b bg-white/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">Stay</Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/listings">Explore</Link>
              <Link href="/host">Host</Link>
              {session ? <Link href="/account">Account</Link> : <Link href="/sign-in">Sign in</Link>}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
