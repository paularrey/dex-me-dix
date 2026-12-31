const founderLinkedIn = "https://linkedin.com/in/john-ugwu-benjamin-5708a6ab";

export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "DexMedix",
  tagline: "Accurate Results. Healthier Tomorrow.",
  description:
    "DexMedix Diagnostics is a medical laboratory in Makurdi, Benue State, offering dependable laboratory testing and health screening.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dexmedix.com.ng",
  logo: "/dexmedix-logo.png",
  founderLinkedIn,
  address: "Jerome Hwande Street, Beside Hallydays Hotel, Ankpa quarter, Makurdi, Benue state, Nigeria",
  phone: "07031625384",
  phoneHref: "+2347031625384",
  email: "dexmedix@gmail.com",
  notifyEmail: process.env.NOTIFY_EMAIL || "dexmedix@gmail.com",
  openingHours: [
    { day: "Monday – Friday", hours: "7:00 AM – 9:00 PM", short: "Mon-Fri" },
    { day: "Saturday", hours: "7:00 AM – 6:00 PM", short: "Sat" },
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
    { label: "LinkedIn", href: founderLinkedIn },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
