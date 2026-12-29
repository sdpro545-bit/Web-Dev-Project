export interface PublicProfile {
  raw_id: string;
  br_id: string;
  name: string;
  profession: string;
  bio: string;
  avatar_url: string;
  watermarked_image_url: string;
  cac_number?: string | null;
  frc_number?: string | null;
  verification_status: "pending_review" | "verified" | "rejected";
  is_verified: boolean;
  verified_at?: string | null;
  is_sample: boolean;
  is_active: boolean;
  subscription_status: "pending" | "active" | "past_due" | "cancelled";
  businesses: Array<{ name: string; photos?: string[] }>;
  experience: Array<{ title: string; organization: string; years?: string }>;
  education: Array<{ qualification: string; institution: string; year?: string }>;
  links: Array<{ label: string; url: string }>;
  created_at: string;
}

export const SAMPLE_PROFILES: PublicProfile[] = [
  {
    raw_id: "A91X72",
    br_id: "BR-A91X72",
    name: "Ada Okafor",
    profession: "Interior Architect & Studio Director",
    bio: "Designing purposeful commercial spaces, residential interiors, and sustainable architectural installations across West Africa and Europe.",
    avatar_url: "/samples/sample_portrait.png",
    watermarked_image_url: "/samples/sample_portrait.png",
    cac_number: "RC-1849204",
    frc_number: "FRC/2022/PRO/004928",
    verification_status: "verified",
    is_verified: true,
    verified_at: "2026-01-15T10:00:00.000Z",
    is_sample: true,
    is_active: true,
    subscription_status: "active",
    businesses: [
      {
        name: "Okafor Studio Living & Design Center",
        photos: [
          "/samples/sample_portrait.png",
          "/samples/sample_tech.png",
          "/samples/sample_audit.png",
        ],
      },
    ],
    experience: [
      {
        title: "Principal Architect",
        organization: "Okafor Architectural Studio",
        years: "2020 – Present",
      },
      {
        title: "Senior Design Associate",
        organization: "Vanguard Design Group",
        years: "2016 – 2020",
      },
    ],
    education: [
      {
        qualification: "B.Sc Architecture & Environmental Design",
        institution: "University of Lagos",
        year: "2015",
      },
    ],
    links: [
      { label: "Portfolio Website", url: "https://okaforstudio.design" },
      { label: "LinkedIn Profile", url: "https://linkedin.com/in/ada-okafor" },
    ],
    created_at: "2026-01-15T10:00:00.000Z",
  },
  {
    raw_id: "T48N21",
    br_id: "BR-T48N21",
    name: "Chukwuma Davis",
    profession: "Principal Cloud Systems Architect",
    bio: "Enterprise distributed infrastructure lead specializing in high-throughput financial telecommunications and container orchestration.",
    avatar_url: "/samples/sample_tech.png",
    watermarked_image_url: "/samples/sample_tech.png",
    cac_number: "RC-9940214",
    frc_number: null,
    verification_status: "verified",
    is_verified: true,
    verified_at: "2026-02-10T14:30:00.000Z",
    is_sample: true,
    is_active: true,
    subscription_status: "active",
    businesses: [
      { name: "Aegis Cloud Systems Ltd", photos: ["/samples/sample_tech.png"] },
    ],
    experience: [
      {
        title: "Principal Cloud Architect",
        organization: "Aegis Systems",
        years: "2021 – Present",
      },
      {
        title: "Staff DevOps Engineer",
        organization: "Fintech Rail Global",
        years: "2017 – 2021",
      },
    ],
    education: [
      {
        qualification: "M.Sc Computer Science",
        institution: "Covenant University",
        year: "2016",
      },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/davis-cloud" },
      { label: "LinkedIn", url: "https://linkedin.com/in/chukwuma-davis" },
    ],
    created_at: "2026-02-10T14:30:00.000Z",
  },
  {
    raw_id: "F93K44",
    br_id: "BR-F93K44",
    name: "Zainab Al-Hassan",
    profession: "Chartered Financial Auditor & Tax Consultant",
    bio: "Providing statutory audit services, forensic accounting, and compliance reviews for multinational corporations and financial institutions.",
    avatar_url: "/samples/sample_audit.png",
    watermarked_image_url: "/samples/sample_audit.png",
    cac_number: "RC-3810482",
    frc_number: "FRC/2019/ICAN/009182",
    verification_status: "verified",
    is_verified: true,
    verified_at: "2026-03-01T09:15:00.000Z",
    is_sample: true,
    is_active: true,
    subscription_status: "active",
    businesses: [
      {
        name: "Al-Hassan & Partners Consulting",
        photos: ["/samples/sample_audit.png"],
      },
    ],
    experience: [
      {
        title: "Managing Partner",
        organization: "Al-Hassan & Partners",
        years: "2019 – Present",
      },
    ],
    education: [
      {
        qualification: "B.Sc Accounting (FCA, ACTI)",
        institution: "Ahmadu Bello University",
        year: "2014",
      },
    ],
    links: [
      { label: "LinkedIn", url: "https://linkedin.com/in/zainab-alhassan" },
    ],
    created_at: "2026-03-01T09:15:00.000Z",
  },
  {
    raw_id: "M74V19",
    br_id: "BR-M74V19",
    name: "Alex Moradi",
    profession: "Product Designer & Spatial Interface Specialist",
    bio: "Crafting intuitive digital experiences, design systems, and spatial computing interfaces for global tech platforms.",
    avatar_url: "/samples/sample_designer.jpg",
    watermarked_image_url: "/samples/sample_designer.jpg",
    cac_number: null,
    frc_number: null,
    verification_status: "verified",
    is_verified: true,
    verified_at: "2026-04-12T11:00:00.000Z",
    is_sample: true,
    is_active: true,
    subscription_status: "active",
    businesses: [
      { name: "Moradi Spatial Studio", photos: ["/samples/sample_designer.jpg"] },
    ],
    experience: [
      {
        title: "Lead Product Designer",
        organization: "Spatial Studio",
        years: "2022 – Present",
      },
    ],
    education: [
      {
        qualification: "B.A. Interaction Design",
        institution: "University of Arts London",
        year: "2018",
      },
    ],
    links: [
      { label: "Portfolio", url: "https://moradi.design" },
      { label: "LinkedIn", url: "https://linkedin.com/in/mhmoradii" },
    ],
    created_at: "2026-04-12T11:00:00.000Z",
  },
];

export async function getPublicProfiles(query?: string): Promise<PublicProfile[]> {
  const q = query?.trim().toLowerCase() || "";
  const list = SAMPLE_PROFILES.filter((p) => p.is_active);
  if (!q) return list;
  return list.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.br_id.toLowerCase().includes(q) ||
      p.raw_id.toLowerCase().includes(q) ||
      p.profession.toLowerCase().includes(q) ||
      p.businesses.some((b) => b.name.toLowerCase().includes(q))
  );
}

export async function getPublicProfileById(
  brId: string
): Promise<PublicProfile | null> {
  const clean = brId.trim().toUpperCase().replace(/^BR-/, "");
  return SAMPLE_PROFILES.find((p) => p.raw_id === clean && p.is_active) || null;
}
