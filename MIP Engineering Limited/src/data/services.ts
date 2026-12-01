export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  image: string;
  alt: string;
  included: string[];
  howWeRun: Array<{ step: string; title: string; detail: string }>;
  safetyNote: string;
}

export const servicesData: ServiceItem[] = [
  {
    slug: "drilling-services",
    title: "Drilling Services",
    shortDesc:
      "Rig operations and crew support planned around your well program, with daily reports and firm safety checks.",
    image: "/images/service_drilling.webp",
    alt: "Land drilling rig at sunrise with Nigerian crew coordinating on the rig floor",
    included: [
      "Pre spud rig readiness and mechanical inspection",
      "Experienced drilling crew coordination and shift supervision",
      "Bottom hole assembly and tubular handling support",
      "Daily operational reporting and non productive time tracking",
      "Wellsite logistics coordination from our Port Harcourt base",
    ],
    howWeRun: [
      { step: "01", title: "Program Review", detail: "Inspect casing points, mud weights and rig requirements." },
      { step: "02", title: "Mobilization", detail: "Stage inspected tools and briefed personnel on location." },
      { step: "03", title: "Execution", detail: "Maintain steady drilling parameters with shift safety huddles." },
      { step: "04", title: "Handover", detail: "Deliver verified well logs and close out reports." },
    ],
    safetyNote:
      "Every drilling shift starts with a documented toolbox talk, well control barrier check and equipment walkdown.",
  },
  {
    slug: "well-construction-and-completions",
    title: "Well Construction and Completions",
    shortDesc:
      "Casing and cementing support through to running completions, so wells are handed over ready to produce.",
    image: "/images/service_well_construction.webp",
    alt: "Nigerian rig crew inspecting casing joints and tongs on a drilling floor",
    included: [
      "Casing running preparation, torque verification and thread inspection",
      "Cementing surface and intermediate string coordination",
      "Completion string assembly and pressure integrity testing",
      "Packer, subsurface safety valve and hanger installation",
      "Final completion tally and handover documentation",
    ],
    howWeRun: [
      { step: "01", title: "Design Check", detail: "Confirm casing tally, fluid compatibility and clearances." },
      { step: "02", title: "Yard Prep", detail: "Function test completion hardware prior to dispatch." },
      { step: "03", title: "Installation", detail: "Run casing and completions under calibrated torque control." },
      { step: "04", title: "Verification", detail: "Pressure test seals and turn over completed well file." },
    ],
    safetyNote:
      "All lifting gear, power tongs and pressure manifolds undergo pre job inspection and certification verification.",
  },
  {
    slug: "electric-wireline",
    title: "Electric Wireline",
    shortDesc:
      "Cased hole and open hole logging and perforating that give your engineers dependable well data.",
    image: "/images/service_wireline.webp",
    alt: "Wireline control cabin with Nigerian engineer reviewing downhole log curves",
    included: [
      "Open hole formation evaluation and resistivity logging",
      "Cased hole cement bond and casing integrity logs",
      "Production logging for flow profile and water cut diagnosis",
      "Precision tubing conveyed and wireline perforating",
      "Real time quality control and digital log delivery",
    ],
    howWeRun: [
      { step: "01", title: "Tool Selection", detail: "Match logging suite to borehole size, temperature and pressure." },
      { step: "02", title: "Calibration", detail: "Perform shop and wellsite sensor verifications." },
      { step: "03", title: "Acquisition", detail: "Acquire clean passes at controlled line speeds." },
      { step: "04", title: "Interpretation", detail: "Deliver checked LAS files and depth correlated plots." },
    ],
    safetyNote:
      "Strict radio silence protocols, grounded units and certified pressure control lubricators govern every perforating run.",
  },
  {
    slug: "slickline-services",
    title: "Slickline Services",
    shortDesc:
      "Mechanical intervention for gauge runs, plug setting, valve work and retrieval, done carefully and on time.",
    image: "/images/service_slickline.webp",
    alt: "Technician rigging a slickline lubricator onto a wellhead with tools laid out neatly",
    included: [
      "Bottom hole pressure and temperature memory gauge surveys",
      "Setting and retrieving bridge plugs, chokes and locks",
      "Gas lift valve changeouts and sliding sleeve shifting",
      "Wax cutting, sand bailing and drift runs",
      "Fishing and debris recovery operations",
    ],
    howWeRun: [
      { step: "01", title: "Well Check", detail: "Review wellhead schematic, tubing ID and restriction depth." },
      { step: "02", title: "Rig Up", detail: "Install BOP stack and lubricator with pressure test." },
      { step: "03", title: "Run", detail: "Track wire tension and depth accurately on every jar stroke." },
      { step: "04", title: "Report", detail: "Provide gauge data tables and mechanical status notes." },
    ],
    safetyNote:
      "Double barrier well control equipment is pressure tested to rated working pressure prior to opening the swab valve.",
  },
  {
    slug: "gyro-surveys",
    title: "Gyro Surveys",
    shortDesc:
      "Directional surveys that keep the well path accurate when other reference tools struggle.",
    image: "/images/service_gyro.webp",
    alt: "Precision directional survey tool calibrated on a clean workbench",
    included: [
      "High accuracy north seeking rate gyro surveys",
      "Multi shot and continuous gyroscopic inclination runs",
      "Casing and tubing orientation in magnetic interference zones",
      "Anti collision verification on closely spaced wellheads",
      "Checked trajectory tables and dogleg severity logs",
    ],
    howWeRun: [
      { step: "01", title: "Trajectory Plan", detail: "Review offset well coordinates and survey intervals." },
      { step: "02", title: "Bench Check", detail: "Verify gyro drift limits and battery health before dispatch." },
      { step: "03", title: "Survey Pass", detail: "Run controlled station or continuous passes through target zone." },
      { step: "04", title: "Validation", detail: "Cross check closure errors and issue final directional report." },
    ],
    safetyNote:
      "Instruments are transported in shock isolated cases and handled under clean ESD safe calibration conditions.",
  },
  {
    slug: "coiled-tubing",
    title: "Coiled Tubing",
    shortDesc:
      "Flexible intervention for cleanouts and stimulation support, run with tight pressure control.",
    image: "/images/service_coiled_tubing.webp",
    alt: "Coiled tubing reel and injector head positioned at a wellsite",
    included: [
      "Wellbore sand, scale and fill cleanout operations",
      "Nitrogen kick off and unloading of liquid loaded wells",
      "Matrix acidizing and fluid placement spotting",
      "Milling plugs and light scale obstructions",
      "Real time pipe fatigue and reel pressure monitoring",
    ],
    howWeRun: [
      { step: "01", title: "Fatigue Audit", detail: "Check coil string life, wall thickness and yield limits." },
      { step: "02", title: "Pressure Test", detail: "Test stripper, quad BOP and treating iron." },
      { step: "03", title: "Intervention", detail: "Monitor weight indicator, pump rate and returns continuously." },
      { step: "04", title: "Close Out", detail: "Update coil fatigue log and deliver job chart package." },
    ],
    safetyNote:
      "Exclusion zones around high pressure treating iron and automated emergency shutdowns protect all site personnel.",
  },
  {
    slug: "pressure-pumping",
    title: "Pressure Pumping",
    shortDesc:
      "Pumping programs for stimulation and cementing, matched to the formation and the job design.",
    image: "/images/service_pumping.webp",
    alt: "Pressure pumping units at dusk with floodlights and crew monitoring data",
    included: [
      "Primary and remedial squeeze cementing support",
      "Acid and chemical stimulation pumping treatments",
      "Surface casing, tubing and wellhead pressure testing",
      "Fluid mixing, density control and displacement metering",
      "High pressure manifold and treating iron deployment",
    ],
    howWeRun: [
      { step: "01", title: "Lab & Schedule", detail: "Verify fluid recipes, pump rates and maximum treating pressures." },
      { step: "02", title: "Iron Rig Up", detail: "Install restrained treating lines and relief valves." },
      { step: "03", title: "Pump Execution", detail: "Record pressure, rate and volume on digital gauges." },
      { step: "04", title: "Review", detail: "Compare actual treating charts against design curves." },
    ],
    safetyNote:
      "Pipe restraints, pressure relief valves and clear line of sight communication are mandatory before any pump engages.",
  },
  {
    slug: "engineering-and-production-support",
    title: "Engineering and Production Support",
    shortDesc:
      "Practical design, planning and technical help that keeps wells producing and keeps cost per barrel in check.",
    image: "/images/service_engineering.webp",
    alt: "Engineers reviewing well schematics and laptops in a bright site office",
    included: [
      "Well intervention program preparation and peer review",
      "Artificial lift troubleshooting and optimization support",
      "Production data review and decline diagnostics",
      "Equipment specification and vendor technical audits",
      "Field supervision and cost tracking support",
    ],
    howWeRun: [
      { step: "01", title: "Data Audit", detail: "Gather well history, completion diagrams and production trends." },
      { step: "02", title: "Engineering", detail: "Prepare practical options with clear cost and risk comparisons." },
      { step: "03", title: "Field Support", detail: "Assign engineers to oversee execution and adjustments." },
      { step: "04", title: "Follow Up", detail: "Track post job production response and document lessons." },
    ],
    safetyNote:
      "Every engineering recommendation includes hazard identification and barrier verification steps before field issue.",
  },
];
