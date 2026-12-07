// Site-wide settings: name, links and contact details.
// Safe to import from server and client components (no secrets in here).
//
// Internal links are checked against your real pages by Next.js typed
// routes (`typedRoutes: true` in next.config.ts). A link to a page that
// doesn't exist, or a typo like "/aboot", fails `npm run build`.

import type { Route } from "next";

/** A link to a page in this site. */
export type InternalLink = {
  readonly title: string;
  readonly href: Route;
};

/** A link to another website. */
export type ExternalLink = {
  readonly title: string;
  readonly href: `https://${string}`;
};

export type EmailAddress = `${string}@${string}.${string}`;

export type SiteConfig = {
  readonly name: string;
  readonly shortName: string;
  readonly description: string;
  /** Full site address with no trailing slash, e.g. "https://example.org.uk" */
  readonly url: string;
  /** Header and mobile menu, in this order */
  readonly mainNav: readonly InternalLink[];
  /** Extra links shown only in the footer */
  readonly footerNav: readonly InternalLink[];
  readonly social: {
    readonly facebook: ExternalLink;
  };
  /** Leave a field out to hide it on the site */
  readonly contact: {
    readonly email?: EmailAddress;
    readonly phone?: string;
    readonly venue?: string;
  };
  /** Registered charity number, shown in the footer if set */
  readonly charityNumber?: string;
};

/**
 * Reads NEXT_PUBLIC_SITE_URL and checks it is a valid http(s) address.
 * An invalid value stops the build instead of producing broken links.
 */
function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: "${raw}"`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`NEXT_PUBLIC_SITE_URL must start with https:// or http://`);
  }
  return url.origin;
}

export const siteConfig: SiteConfig = {
  name: "Heart of the Forest Dramatic Society",
  shortName: "HOTF Dramatic Society",
  description:
    "A community panto and theatre charity group. Book tickets and get involved!",
  url: getSiteUrl(),

  mainNav: [
    { title: "Home", href: "/" },
    { title: "What's On", href: "/whats-on" },
    { title: "About Us", href: "/about" },
    { title: "Get Involved", href: "/get-involved" },
    { title: "Contact", href: "/contact" },
  ],

  footerNav: [{ title: "Privacy Policy", href: "/privacy" }],

  social: {
    facebook: {
      title: "Facebook",
      href: "https://www.facebook.com/heartoftheforestdramaticsociety",
    },
  },

  contact: {
    email: "heartoftheforestdramasociety@gmail.com",
    // email: "hello@example.org.uk",
    // phone: "01234 567890",
    // venue: "Village Hall, ...",
  },

  charityNumber: "1185344",
};
