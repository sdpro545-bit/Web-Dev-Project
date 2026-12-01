export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  iconName:
    | "Drill"
    | "Layers"
    | "Activity"
    | "Wrench"
    | "Compass"
    | "CircleDot"
    | "Gauge"
    | "TrendingUp";
  included: string[];
  processSteps: { title: string; detail: string }[];
  safetyNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "drilling-services",
    title: "Drilling Services",
    shortTitle: "Drilling",
    summary:
      "Rig operations and crew support planned around your well program, with clear daily reporting and strict safety checks.",
    intro:
      "Our drilling crews coordinate rig floor operations, equipment checks and daily wellsite reporting so operators stay on schedule with zero shortcuts.",
    image: "/images/service_drilling.jpg",
    imageAlt: "Land drilling rig at first light with crew working on the rig floor",
    iconName: "Drill",
    included: [
      "Pre spud rig floor readiness and equipment inspection",
      "Experienced Nigerian drilling crew support on shift",
      "Daily operational logs and clear morning handover reports",
      "Bottom hole assembly handling and tubular tally checks",
      "Continuous well control and kick detection readiness",
    ],
    processSteps: [
      { title: "Review Program", detail: "Study your well plan, casing points and hazard profile." },
      { title: "Inspect Gear", detail: "Verify tools, certifications and spares before mobilization." },
      { title: "Execute Shifts", detail: "Run disciplined rig floor operations with live reporting." },
      { title: "Close Out", detail: "Deliver full operational logs and post well lessons." },
    ],
    safetyNote:
      "Every shift begins with a toolbox talk, barrier verification and clear stop work authority for every crew member on location.",
  },
  {
    slug: "well-construction-and-completions",
    title: "Well Construction and Completions",
    shortTitle: "Well Construction",
    summary:
      "From casing and cementing support to running completions, we prepare wells to hand over ready for production.",
    intro:
      "Tedwal supports casing running, cementing coordination and completion installation with disciplined torque control and pressure testing.",
    image: "/images/service_well_construction.jpg",
    imageAlt: "Crew inspecting threaded steel casing joints and hydraulic tongs on a rig floor",
    iconName: "Layers",
    included: [
      "Casing tallying, thread inspection and running support",
      "Primary cementing coordination and displacement monitoring",
      "Completion string preparation and space out verification",
      "Packer setting and wellhead integrity pressure checks",
      "Complete handover documentation for production teams",
    ],
    processSteps: [
      { title: "Verify Design", detail: "Confirm completion schematic, tolerances and metallurgy." },
      { title: "Stage Equipment", detail: "Function test valves, packers and running tools on deck." },
      { title: "Run String", detail: "Install casing and completion hardware to exact depth." },
      { title: "Test and Handover", detail: "Complete integrity tests and issue final well records." },
    ],
    safetyNote:
      "All pressure boundaries and lifting gear are inspected and signed off before any tubular or completion assembly enters the wellbore.",
  },
  {
    slug: "electric-wireline",
    title: "Electric Wireline",
    shortTitle: "Electric Wireline",
    summary:
      "Cased hole and open hole logging, perforating and evaluation that give your team reliable well data.",
    intro:
      "Our electric wireline units deliver clean formation logs, cement bond evaluation and precision perforating with disciplined surface pressure control.",
    image: "/images/service_wireline.jpg",
    imageAlt: "Coastal energy horizon at dusk showing calm sky and distant rig silhouette",
    iconName: "Activity",
    included: [
      "Open hole formation evaluation and resistivity logging",
      "Cased hole cement bond and casing inspection logs",
      "Production logging for flow profile diagnostics",
      "Precision perforating and plug setting operations",
      "Quality checked digital log deliverables for reservoir teams",
    ],
    processSteps: [
      { title: "Tool Selection", detail: "Match logging suite and sensors to wellbore conditions." },
      { title: "Rig Up Safely", detail: "Pressure test lubricator and blowout preventer stack." },
      { title: "Acquire Logs", detail: "Record calibrated passes at controlled line speed." },
      { title: "Deliver Data", detail: "Provide clean LAS files and field interpretation notes." },
    ],
    safetyNote:
      "Radio silence, stray voltage checks and strict explosive handling procedures govern every perforating operation.",
  },
  {
    slug: "slickline-services",
    title: "Slickline Services",
    shortTitle: "Slickline",
    summary:
      "Mechanical intervention for gauge runs, plug setting, valve work and retrieval, done with care and speed.",
    intro:
      "Compact slickline units handle routine downhole mechanical work, memory gauge surveys and gas lift valve changeouts with minimal footprint.",
    image: "/images/hero_engineer.jpg",
    imageAlt: "Field technician inspecting slickline intervention tools beside a rig",
    iconName: "Wrench",
    included: [
      "Bottom hole pressure and temperature memory gauge runs",
      "Bridge plug, choke and safety valve setting and retrieval",
      "Tubing clearance drifting, bailing and paraffin cutting",
      "Gas lift valve changeouts and sliding sleeve shifting",
      "Fishing and recovery of downhole mechanical hardware",
    ],
    processSteps: [
      { title: "Check Wellbore", detail: "Confirm tubing ID, restrictions and wellhead pressure." },
      { title: "Pressure Test", detail: "Test stuffing box, lubricator and Christmas tree connections." },
      { title: "Run Intervention", detail: "Execute jar and tool manipulation with wire tension control." },
      { title: "Log Results", detail: "Download memory gauges and verify mechanical status." },
    ],
    safetyNote:
      "Wire tension limits, lubricator pressure testing and clear exclusion zones are maintained throughout every slickline run.",
  },
  {
    slug: "gyro-surveys",
    title: "Gyro Surveys",
    shortTitle: "Gyro Surveys",
    summary:
      "Precise directional surveys that keep well paths accurate where other tools lose their reference.",
    intro:
      "Our north seeking gyroscopic survey tools map wellbore trajectory inside cased holes, congested slots and magnetic interference zones.",
    image: "/images/service_gyro.jpg",
    imageAlt: "Technician calibrating a precision directional survey gyro tool on a workbench",
    iconName: "Compass",
    included: [
      "North seeking gyro surveys in cased and open holes",
      "Multi shot and continuous drop survey capability",
      "Anti collision verification in multi well conductor slots",
      "Whipstock and mud motor orientation checks",
      "Verified trajectory reports for drilling and reservoir teams",
    ],
    processSteps: [
      { title: "Calibrate Tool", detail: "Complete surface alignment and sensor drift checks." },
      { title: "Confirm Plan", detail: "Review station intervals and anti collision clearances." },
      { title: "Acquire Survey", detail: "Run stable stations or continuous passes downhole." },
      { title: "Validate Path", detail: "Deliver closed survey tables and dogleg calculations." },
    ],
    safetyNote:
      "Tools are calibrated before dispatch and verified at surface before and after each run to prevent navigation errors.",
  },
  {
    slug: "coiled-tubing",
    title: "Coiled Tubing",
    shortTitle: "Coiled Tubing",
    summary:
      "Flexible intervention for cleanouts, stimulation support and live well work with controlled pressure.",
    intro:
      "Continuous coiled tubing spreads enable live well cleanouts, nitrogen kickoff and targeted chemical placement without killing the well.",
    image: "/images/service_coiled_tubing.jpg",
    imageAlt: "Coiled tubing reel and injector head at a wellsite with crew in position",
    iconName: "CircleDot",
    included: [
      "Wellbore sand, scale and fill cleanout operations",
      "Nitrogen lifting and unloading to restore flow",
      "Matrix acidizing and fluid placement through coil",
      "Live well milling and plug drill out support",
      "Real time pipe fatigue tracking and pressure monitoring",
    ],
    processSteps: [
      { title: "Model Forces", detail: "Run tubing force, hydraulics and fatigue simulations." },
      { title: "Rig Up Spread", detail: "Position injector head, reel and quad blowout preventer." },
      { title: "Pump and Treat", detail: "Monitor circulating rates, weight and wellhead pressure." },
      { title: "Rig Down", detail: "Flush coil, update fatigue logs and secure the wellhead." },
    ],
    safetyNote:
      "Quad blowout preventers, dual check valves and continuous pipe fatigue monitoring protect every live well intervention.",
  },
  {
    slug: "pressure-pumping",
    title: "Pressure Pumping",
    shortTitle: "Pressure Pumping",
    summary:
      "Pumping programs for stimulation and cementing, matched to the formation and the job design.",
    intro:
      "High pressure pumping units and blending controls deliver accurate fluid rates, densities and treating pressures across cementing and stimulation jobs.",
    image: "/images/service_pressure_pumping.jpg",
    imageAlt: "High pressure pumping units on location at dusk with crew monitoring data van",
    iconName: "Gauge",
    included: [
      "Primary and remedial cementing pumping services",
      "Matrix stimulation and acid treatment pumping",
      "Wellbore pressure testing and injectivity tests",
      "Automated density and rate control at the manifold",
      "Recorded pressure charts and post job treatment summaries",
    ],
    processSteps: [
      { title: "Lab Match", detail: "Verify fluid chemistry, rheology and compatibility." },
      { title: "Line Test", detail: "Pressure test treating iron and relief valves to rated limits." },
      { title: "Execute Pump", detail: "Follow staged rate and pressure schedule cleanly." },
      { title: "Review Charts", detail: "Deliver full digital pressure and volume records." },
    ],
    safetyNote:
      "Treating iron restraints, automated overpressure shutdowns and strict red zone barriers are enforced during all pumping.",
  },
  {
    slug: "production-support",
    title: "Production Support",
    shortTitle: "Production Support",
    summary:
      "Practical solutions that help wells produce steadily and reduce the cost of every barrel.",
    intro:
      "We help operators sustain daily output through surface testing, choke management, flowline maintenance and timely well surveillance.",
    image: "/images/service_production.jpg",
    imageAlt: "Technician checking gauges on a tidy production manifold with green painted valves",
    iconName: "TrendingUp",
    included: [
      "Wellhead maintenance, greasing and valve integrity checks",
      "Surface well testing and separator rate verification",
      "Flowline integrity support and chemical injection checks",
      "Routine surveillance to spot decline early",
      "Clear monthly production support summaries",
    ],
    processSteps: [
      { title: "Baseline Well", detail: "Measure current rates, pressures and surface bottlenecks." },
      { title: "Plan Work", detail: "Schedule non intrusive maintenance and surveillance checks." },
      { title: "Stabilize Flow", detail: "Execute valve, choke and surface testing adjustments." },
      { title: "Track Uptime", detail: "Report availability trends and recommended next actions." },
    ],
    safetyNote:
      "Process isolation, lock out tag out and gas detection checks are mandatory before opening any pressurized surface line.",
  },
];

export const MARQUEE_ITEMS = SERVICES.map((s) => s.shortTitle);
