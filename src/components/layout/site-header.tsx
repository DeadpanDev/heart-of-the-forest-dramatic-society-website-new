// src/components/layout/site-header.tsx
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href="/" className="font-heading text-lg font-semibold">
          {siteConfig.shortName}
        </Link>
        <MainNav />
        <MobileNav />
      </div>
    </header>
  );
}
