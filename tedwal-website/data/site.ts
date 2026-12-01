export interface SiteConfig {
  legalName: string;
  displayName: string;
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
  address: "Pinnock Estate, Lekki, Lagos",
  phone: "",
  email: "",
  stats: {
    operatorsCount: "",
    yearsInOperation: "",
    locationsServed: "",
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
