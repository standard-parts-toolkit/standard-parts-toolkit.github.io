// Industry associations & standards SPT is a member of / builds on.
// Shared by the home-page Memberships callout and the site footer so both
// stay in sync. Add new entries here — order is the display order.
//
// Each entry:
//   name  — association/standard name (used for alt text, title, and footer link)
//   href  — link (opens in a new tab)
//   logo  — path under /public to the badge image. These are square-ish badges
//           (not wide wordmarks); the callout renders each on a white tile so
//           transparent-PNG and opaque-JPG assets look consistent.
//   blurb — optional one-liner shown under the name in the home-page callout.

export interface Membership {
  name: string;
  href: string;
  logo: string;
  blurb?: string;
}

export const memberships: Membership[] = [
  {
    name: 'AutoCare Association',
    href: 'https://www.autocare.org/',
    logo: '/logos/aca_member_badge.jpg',
    blurb: 'Member of the AutoCare Association.',
  },
  {
    name: 'ACES',
    href: 'https://www.autocare.org/aces',
    logo: '/logos/aces_logo.png',
    blurb: 'Built on the ACES vehicle-fitment standard.',
  },
  {
    name: 'PIES',
    href: 'https://www.autocare.org/pies',
    logo: '/logos/pies_logo.png',
    blurb: 'Built on the PIES product-information standard.',
  },
];
