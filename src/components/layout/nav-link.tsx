"use client";

import type { ReactNode } from "react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = {
  /** Must be a real page in this site (checked by typed routes) */
  href: Route;
  children: ReactNode;
  className?: string;
  /** Extra classes added when this link is the current page */
  activeClassName?: string;
  onClick?: () => void;
};

/**
 * True when `href` is the current page or one of its sub-pages.
 * "/" only matches the home page itself, so Home isn't always highlighted.
 */
export function isActivePath(pathname: string, href: Route): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** A link that marks itself as the current page for styling and screen readers. */
export function NavLink({
  href,
  children,
  className,
  activeClassName,
  onClick,
}: NavLinkProps) {
  const pathname = usePathname();
  const active = isActivePath(pathname, href);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(className, active && activeClassName)}
    >
      {children}
    </Link>
  );
}
