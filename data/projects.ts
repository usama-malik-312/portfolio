export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  label: string;
  description: string;
  myRole: string;
  tech: string[];
  liveUrl: string | null;
  images: string[];
  featured: boolean;
  homepageOrder: number | null;
}

export const projects: Project[] = [
  {
    id: "darbconnect",
    title: "DarbConnect",
    client: "National Transportation Solution Co. — Riyadh, Saudi Arabia",
    category: "Enterprise Fleet & Maintenance Platform",
    label: "01 — IoT FLEET MANAGEMENT · KSA",
    description:
      "Enterprise-grade IoT fleet management and maintenance platform for garages, fleet operators, and service providers. Modules: account management, fleet ops, garage/station management, invoicing, payments, credit/debit notes, and centralized service tracking. Integrated AI-powered predictive maintenance, automated alerts, and third-party services including ZATCA (Saudi e-invoicing), ELM VIN, WhatsApp/Meta API, Infobip, and Outlook SMTP — reducing manual effort by up to 70%.",
    myRole:
      "Front-End Developer — built all dashboard UI modules from scratch, integrated third-party APIs, and worked with backend team on API contracts.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "WebSockets", "REST APIs", "ZATCA", "ELM VIN", "WhatsApp/Meta API"],
    liveUrl: "https://ntsc.sa/",
    images: [
      "/projects/darbconnect/1.png",
      "/projects/darbconnect/maintenance-new.png",
      "/projects/darbconnect/monitoring.png",
    ],
    featured: true,
    homepageOrder: 1,
  },
  {
    id: "fleeetos",
    title: "FleetOS",
    client: "Bayanat Smart Systems LLC — Dubai, UAE",
    category: "Fleet & Garage Management SaaS",
    label: "02 — FLEET SaaS · UAE",
    description:
      "Scalable fleet and garage management SaaS with end-to-end financial and operational workflows. Modules: accounts, fleet, garage/station operations, invoicing, payments, credit/debit notes, and profitability tracking. IoT-based real-time fleet monitoring with an AI-powered Predictive Maintenance System — automated alerts and recommendations digitized operations reducing manual effort by ~90%.",
    myRole:
      "Front-End Developer — built all UI modules, integrated IoT real-time monitoring feeds and third-party API connections.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "WebSockets", "REST APIs"],
    liveUrl: "https://bayanatss.com/",
    images: ["/projects/fleeetos/1.png"],
    featured: true,
    homepageOrder: 2,
  },
  {
    id: "mobilityx",
    title: "MobilityX",
    client: "Bayanat Smart Systems LLC — Dubai, UAE",
    category: "Mobility & Ride-Booking Platform",
    label: "03 — RIDE SHARING · UAE",
    description:
      "Mobility platform supporting ride-sharing, vehicle booking, bus reservations, and shuttle services. End-to-end booking workflows with dynamic pricing, trip management, ratings/reviews, and payment integration. Real-time vehicle tracking and live ride updates via WebSocket. Integrated Google Maps, OSRM, and Mapbox for route optimization and navigation, plus Meta WhatsApp APIs for automated notifications.",
    myRole:
      "Front-End Developer — built rider and driver interfaces, real-time map integration, booking flow, and live trip tracking UI.",
    tech: ["React.js", "TypeScript", "WebSockets", "Google Maps", "OSRM", "Mapbox", "WhatsApp/Meta API"],
    liveUrl: "https://bayanatss.com/",
    images: ["/projects/mobilityx/1.png"],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "rxlink",
    title: "RxLink",
    client: "Riyadh Airline — Riyadh, Saudi Arabia",
    category: "Internal Staff Transportation Platform",
    label: "04 — STAFF MOBILITY · KSA",
    description:
      "Internal employee transportation platform for Riyadh Airline enabling ride booking, shuttle services, and staff transport management. Implemented booking workflows, trip scheduling, pricing logic, reviews/feedback, and employee ride management. Real-time vehicle tracking via WebSocket. Integrated Google Maps, OSRM, and Mapbox for route optimization, plus Meta WhatsApp APIs for automated notifications.",
    myRole:
      "Front-End Developer — built all booking, scheduling, and tracking UI modules.",
    tech: ["React.js", "TypeScript", "WebSockets", "Google Maps", "OSRM", "Mapbox", "WhatsApp/Meta API"],
    liveUrl: null,
    images: ["/projects/rxlink/1.png"],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "vms",
    title: "VMS — Vehicle Management System",
    client: "LeadTimes LLC — UAE",
    category: "Fleet Operations Dashboard",
    label: "05 — VEHICLE MANAGEMENT · UAE",
    description:
      "Lightweight vehicle management system for managing vehicles, drivers, fuel consumption, and operational expenses. Driver assignment, vehicle allocation, odometer tracking, and maintenance/service history. Fuel tracking, expense monitoring, and historical reporting. Vincario VIN API integration for vehicle data verification and streamlined record-keeping.",
    myRole:
      "Front-End Developer — sole frontend contributor, built all dashboard UI and integrated Vincario VIN API.",
    tech: ["React.js", "TypeScript", "REST APIs", "Vincario VIN API"],
    liveUrl: null,
    images: ["/projects/vms/1.png"],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "flotillaiot",
    title: "Flotilla IoT",
    client: "Enroute Technologies — Internal Product",
    category: "White-Label GPS Tracking Platform",
    label: "06 — GPS PLATFORM · GLOBAL",
    description:
      "Enroute's flagship white-label GPS tracking and fleet management platform — hardware-agnostic, compatible with 2,000+ GPS devices, supporting white-label branding with custom domains and logos, and both cloud (SaaS) and on-premises deployment. Used by GPS service providers and enterprise fleet operators worldwide. Features: live vehicle tracking, route optimization, driver behaviour monitoring, maintenance scheduling, and operational analytics.",
    myRole:
      "Front-End Developer — built dashboard UI, integrated real-time telemetry feeds and hardware-agnostic device management modules.",
    tech: ["React.js", "TypeScript", "WebSockets", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://flotillaiot.com/",
    images: [
      "/projects/flotillaiot/1.png",
      "/projects/flotillaiot/Flotilla-Monitoring.png",
      "/projects/flotillaiot/Flotilla-trackers-table-view.png",
    ],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "sianty",
    title: "Sianty",
    client: "Enroute Technologies — UAE Market",
    category: "Automotive Workshop ERP — UAE",
    label: "07 — GARAGE ERP · UAE",
    description:
      "All-in-one automotive ERP for UAE workshops. Smart garage management system to manage jobs, inventory, and billing from a single dashboard. Modules: digital job card creation and tracking, parts inventory management, invoicing and billing, revenue analytics, predictive maintenance scheduling, real-time job status monitoring, mobile access, and customer communication — enabling UAE workshops to eliminate paper-based operations entirely.",
    myRole:
      "Front-End Developer — built all ERP UI modules including job cards, inventory, invoicing, analytics dashboard, and real-time monitoring views.",
    tech: ["React.js", "Node.js", "MySQL", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://sianty.com/",
    images: [
      "/projects/sianty/1.png",
      "/projects/sianty/job-card-items-menu-two.png",
      "/projects/sianty/112.jpg",
    ],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "tabsera",
    title: "Tabsera",
    client: "Smart Fusion — Pakistan / Gulf",
    category: "AI-Powered E-Learning Platform",
    label: "08 — AI EDUCATION · MENA",
    description:
      "AI-powered learning platform offering structured courses, 1-on-1 video tutoring with live instructors, AI tutors, gamification, and parent dashboards for monitoring children's progress. Bilingual (English/Arabic), designed for safe remote education for families. Merchant marketplace integration enabling transactions between learners and service providers.",
    myRole:
      "Full Stack Developer — built the complete platform from scratch including React frontend, Node.js/Express backend, MongoDB schema, and marketplace integration.",
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "React Query", "Tailwind CSS"],
    liveUrl: "https://www.tabsera.com/",
    images: ["/projects/tabsera/1.png"],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "medicalens",
    title: "Medicalens",
    client: "Zigron Inc — Islamabad",
    category: "Healthcare Fraud Detection Platform",
    label: "09 — HEALTHCARE FWA · INSURANCE",
    description:
      "Healthcare platform for insurance companies focused on detecting Fraud, Waste & Abuse (FWA) in medical claims. Secure role-based user management module with authentication and authorization for insurance company staff. Frontend and backend components for handling sensitive medical claims data.",
    myRole:
      "Full Stack Developer (Intern) — built frontend UI and backend user management module.",
    tech: ["React.js", "Node.js", "GraphQL", "PostgreSQL"],
    liveUrl: "https://www.zigron.com/",
    images: ["/projects/medicalens/1.png"],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "silicodes",
    title: "Silicodes",
    client: "US-Based Tech Agency",
    category: "Marketing Website",
    label: "10 — US CLIENT · MARKETING",
    description:
      "Marketing and portfolio website for Silicodes, a US-based technology agency specializing in Full-Stack SaaS Development, AI automation, and process automation for enterprise clients across the United States. Fully responsive, SEO-optimized, and deployed to production on Vercel.",
    myRole:
      "Frontend Developer — sole developer, built the complete site from design to production deployment.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "https://www.silicodes.com/",
    images: ["/projects/silicodes/1.png"],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "dispatchpro",
    title: "DispatchPro",
    client: "US Logistics Market",
    category: "Truck Dispatching Automation",
    label: "11 — LOGISTICS SaaS · USA  🚧 IN PROGRESS",
    description:
      "Truck dispatching automation software for the US logistics market. Automates dispatcher–driver–broker communication workflows — load management, real-time shipment status tracking, document generation (rate confirmations, bills of lading), driver assignment, and broker integration. Currently in active development.",
    myRole:
      "Full Stack Developer — sole developer, building end-to-end.",
    tech: ["React.js", "Node.js", "PostgreSQL", "WebSockets"],
    liveUrl: "https://dispatch-pro-three.vercel.app/",
    images: [],
    featured: false,
    homepageOrder: null,
  },
  {
    id: "pos",
    title: "POS + Inventory Management",
    client: "Internal / Client Project",
    category: "Point of Sale System",
    label: "12 — RETAIL POS",
    description:
      "Point-of-sale system with barcode scanning UI, real-time inventory tracking, stock alerts, receipt generation, and a sales reporting dashboard for retail businesses.",
    myRole:
      "Full Stack Developer — built complete frontend and backend.",
    tech: ["React.js", "Node.js", "MySQL"],
    liveUrl: null,
    images: ["/projects/pos/1.png"],
    featured: false,
    homepageOrder: null,
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.homepageOrder ?? 99) - (b.homepageOrder ?? 99));

export const otherProjects = projects.filter((p) => !p.featured);
