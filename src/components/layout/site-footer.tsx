import Link from "next/link";
import { cacheLife } from "next/cache";
import { siteConfig, type InternalLink } from "@/lib/site-config";

/**
 * The current year for the copyright line.
 * With cacheComponents on, `new Date()` must be cached or the build fails;
 * the year only changes once a year, so it's cached for as long as possible.
 */
async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/**
 * Turns a displayed phone number into a tel: link.
 * "01234 567890" -> "tel:01234567890", "+44 (0)1234 567890" -> "tel:+441234567890"
 */
function toTelHref(phone: string): `tel:${string}` {
  const digits = phone.replace(/\(0\)/g, "").replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

const linkClass =
  "rounded-sm text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none";

export async function SiteFooter() {
  const year = await getCurrentYear();
  const {
    name,
    description,
    mainNav,
    footerNav,
    social,
    contact,
    charityNumber,
  } = siteConfig;

  const footerLinks: readonly InternalLink[] = [...mainNav, ...footerNav];
  const hasContact = Boolean(contact.email || contact.phone || contact.venue);

  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-3">
          <p className="font-heading text-lg">{name}</p>
          <p className="max-w-xs text-sm text-muted-foreground">
            {description}
          </p>
          <a
            href={social.facebook.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Follow us on {social.facebook.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <nav aria-label="Footer" className="space-y-3">
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="space-y-2">
            {footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {hasContact && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold">Contact</h2>
            <address className="space-y-2 not-italic">
              {contact.venue && (
                <p className="text-sm text-muted-foreground">{contact.venue}</p>
              )}
              {contact.email && (
                <p>
                  <a href={`mailto:${contact.email}`} className={linkClass}>
                    {contact.email}
                  </a>
                </p>
              )}
              {contact.phone && (
                <p>
                  <a href={toTelHref(contact.phone)} className={linkClass}>
                    {contact.phone}
                  </a>
                </p>
              )}
            </address>
          </div>
        )}
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {year} {name}
          </p>
          {charityNumber && (
            <p>
              Registered UK charity number{" "}
              <span className="font-semibold">{charityNumber}</span>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
