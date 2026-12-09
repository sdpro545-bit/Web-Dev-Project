export interface SiteConfig {
  legalName: string;
  displayName: string;
  contactName: string;
  address: string;
  phone: string;
  email: string;
  stats: {
    operatorsCount: string;
    yearsInOperation: string;
    locationsServed: string;
    testimonialText: string;
  };
}

export const SITE: SiteConfig = {
  legalName: "TEDWAL GLOBAL RESOURCES LTD",
  displayName: "Tedwal Global Resources Ltd",
  contactName: "Sheila Gold",
  address: "Pinnock Estate, Lekki, Lagos",
  phone: "07075281668",
  email: "info@tedwal.com",
  stats: {
    operatorsCount: "",
    yearsInOperation: "",
    locationsServed: "Worldwide",
    testimonialText: "",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Operations", href: "/operations" },
  { label: "Safety", href: "/safety" },
  { label: "Careers", href: "/careers" },
] as const;
