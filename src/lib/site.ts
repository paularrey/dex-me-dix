export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "DexMedix",
  tagline: "Accurate Results. Healthier Tomorrow.",
  description:
    "DexMedix Diagnostics in Makurdi is led by John Ugwu Benjamin, a licensed Medical Laboratory Scientist and Clinical Chemical Pathologist. Our guiding principle is diagnosis before medications.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  logo: "/logo.jpeg",
  address: "Jerome Hwande Street, Beside Hallydays Hotel, Ankpa quarter, Makurdi, Benue state, Nigeria",
  phone: "07031625384",
  phoneHref: "+2347031625384",
  email: "info@dexmedix.com",
  notifyEmail: process.env.NOTIFY_EMAIL || "paulmichaelomega@gmail.com",
  openingHours: [
    { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM", short: "Mon-Fri" },
    { day: "Saturday", hours: "9:00 AM – 3:00 PM", short: "Sat" },
    { day: "Sunday", hours: "Closed", short: "Sun" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Test Packages", href: "/packages" },
    { label: "Book a Test", href: "/book" },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "X (Twitter)", href: "https://x.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
