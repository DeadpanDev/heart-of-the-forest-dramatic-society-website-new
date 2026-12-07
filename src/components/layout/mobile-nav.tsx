"use client";

import { useEffect, useState } from "react";
import { Dialog } from "radix-ui";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, type InternalLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { NavLink } from "./nav-link";

type MobileNavProps = {
  /** Defaults to the main navigation in site-config.ts */
  items?: readonly InternalLink[];
  className?: string;
};

/** Matches Tailwind's `md` breakpoint, where MainNav is shown instead. */
const DESKTOP_QUERY = "(min-width: 48rem)";

/**
 * Menu button and slide-in panel for small screens.
 * Radix Dialog handles focus trapping, Escape to close and scroll locking.
 */
export function MobileNav({ items = siteConfig.mainNav, className }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  // Close the menu if the window is widened to desktop size while it's open,
  // so the page isn't left scroll-locked behind a hidden panel.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          className={cn("md:hidden", className)}
        >
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />

        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col gap-6 bg-background p-6 shadow-lg data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="font-heading text-lg">
              {siteConfig.shortName}
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X className="size-5" aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="sr-only">
            Links to the main pages of the site
          </Dialog.Description>

          <nav aria-label="Main">
            <ul className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                    activeClassName="bg-primary/10 text-primary hover:bg-primary/15"
                  >
                    {item.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={siteConfig.social.facebook.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Follow us on {siteConfig.social.facebook.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
