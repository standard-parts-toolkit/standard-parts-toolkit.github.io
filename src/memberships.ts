// Industry associations & standards bodies SPT is a member of.
// Shared by the home-page Memberships callout and the site footer so both
// stay in sync. Add new entries here — order is the display order.
//
// Each entry:
//   name  — association name (used for alt text, title, and the text fallback)
//   href  — link to the association (opens in a new tab)
//   logo  — optional path under /public to a transparent PNG normalized to the
//           same 96×32 box the customer LogoWall uses (PNG @3× = 288×96). When
//           omitted, the callout renders the `name` as a styled wordmark so a
//           missing asset never shows a broken image. Drop the file in
//           public/logos/ and set this field to switch to the logo.
//   blurb — optional one-liner shown under the name in the home-page callout.

export interface Membership {
  name: string;
  href: string;
  logo?: string;
  blurb?: string;
}

export const memberships: Membership[] = [
  {
    name: 'AutoCare Association',
    href: 'https://www.autocare.org/',
    // logo: '/logos/autocare-association.png', // TODO: add asset, then enable
    blurb: 'Member of the association behind the ACES & PIES data standards.',
  },
];
