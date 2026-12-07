import { siteConfig, type InternalLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { NavLink } from "./nav-link";

type MainNavProps = {
  /** Defaults to the main navigation in site-config.ts */
  items?: readonly InternalLink[];
  className?: string;
};

/** Desktop navigation. Hidden below the `md` breakpoint, where MobileNav takes over. */
export function MainNav({ items = siteConfig.mainNav, className }: MainNavProps) {
  return (
    <nav aria-label="Main" className={cn("hidden md:block", className)}>
      <ul className="flex items-center gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <NavLink
              href={item.href}
              className="rounded-4xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
