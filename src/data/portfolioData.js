/**
 * ============================================================================
 * OPERATIONS MANAGER PORTFOLIO — EDITABLE PROFILE DATA
 * ============================================================================
 * Update this single file with your real name, experience, metrics, and contact
 * details. Every section on the website reads directly from here.
 */

export const portfolioData = {
  // 1. Personal & Executive Summary
  personal: {
    brandName: "Kamal Yadav",
    initials: "KY",
    fullName: "Kamal Yadav",
    role: "Operations Manager",
    taglineBadge: "Operations Leadership · Process & Delivery Excellence",
    availability: "Open to Senior Operations & General Management Roles",
    location: "Jaipur, Rajasthan · Pan-India & Hybrid",
    email: "kamal.yadav@opsleadership.in",
    phone: "+91 98XXX XXXXX",
    resumeUrl: "#contact", // Replace with your PDF resume path e.g. "/Rohan-Verma-Resume.pdf"
    flipbookPdfUrl: "/docs/kamal-yadav-portfolio.pdf", // Default PDF for the Flipbook page

    heroHeadlineStart: "Turning Operational Complexity into",
    heroHeadlineAccent: "Predictable Execution.",
    heroSubheadline:
      "I lead multi-functional teams, standardize end-to-end workflows, and own P&L efficiency—helping growing organizations scale service delivery without sacrificing quality or margins.",

    aboutTitle: "Grounded in day-to-day floor execution and strategic P&L accountability.",
    aboutParagraphs: [
      "Over the last 6+ years in operations and general management, I've built a track record of taking fragmented processes and turning them into reliable, metric-driven systems. My work sits at the intersection of people leadership, vendor governance, and cost discipline.",
      "Whether managing a 45-person regional delivery floor, renegotiating third-party service contracts, or rolling out weekly KPI review cadences, I focus on practical improvements that teams can actually sustain.",
    ],
    languages: ["English", "Hindi"],
    education: "MBA in Operations & Supply Chain Management",

    // Executive KPI Strip
    stats: [
      { label: "Years in Operations", value: "6+" },
      { label: "Team Size Led", value: "45+" },
      { label: "Annual Cost Savings", value: "₹1.4 Cr" },
      { label: "SLA Adherence Rate", value: "99.2%" },
    ],

    // Hero Executive Snapshot Pillars
    pillars: [
      {
        title: "Process & SOP Governance",
        detail: "Standardized playbooks, bottleneck removal & Lean execution",
      },
      {
        title: "P&L & Cost Efficiency",
        detail: "Budget ownership, unit economics & margin protection",
      },
      {
        title: "Vendor & SLA Management",
        detail: "Contract negotiation, QBR scorecards & risk mitigation",
      },
      {
        title: "Team Scaling & Culture",
        detail: "Shift planning, onboarding frameworks & KPI coaching",
      },
    ],
  },

  // 2. Professional Links
  socials: [
    { name: "LinkedIn", handle: "/in/kamal-yadav-ops", url: "https://linkedin.com" },
    { name: "Email", handle: "kamal.yadav@opsleadership.in", url: "mailto:kamal.yadav@opsleadership.in" },
  ],

  // 3. Key Operational Initiatives (Management Case Studies)
  // Categories: "Process & SOPs", "Vendor & Cost", "Team & Scale"
  initiatives: [
    {
      id: "sla-turnaround-redesign",
      title: "Regional Fulfillment & SLA Turnaround Program",
      category: "Process & SOPs",
      year: "2026",
      scope: "3 Regional Hubs · 12,000+ Monthly Orders",
      summary:
        "Redesigned order routing, escalation tiers, and daily shift handoffs to eliminate delivery delays and missed client SLAs.",
      headlineMetric: "34% Faster TAT",
      beforeMetric: { label: "Before", value: "86.4% SLA" },
      afterMetric: { label: "After", value: "99.2% SLA" },
      progressPercent: 99,
      tags: ["SLA Governance", "SOP Design", "Shift Handoffs", "Root Cause Analysis"],
      details: {
        bottleneck:
          "Frequent handoff gaps between intake, dispatch, and last-mile partners caused turnaround times to slip past 48 hours and triggered recurring client escalations.",
        execution:
          "Mapped the end-to-end value stream across all 3 hubs, introduced a 3-tier escalation matrix with clear ownership, and instituted 15-minute morning standups backed by a live exception tracker.",
        stakeholders: "Regional Hub Leads, Client Success, Logistics Partners, QA Team",
        deliverables: [
          "Standard Operating Procedures (18 core workflows)",
          "Daily Exception & Escalation Dashboard",
          "Cross-hub capacity balancing schedule",
        ],
        outcomes: [
          "Reduced average order turnaround time by 34%",
          "Lifted SLA compliance from 86.4% to 99.2% within 90 days",
          "Cut repeat customer escalations by 61%",
        ],
      },
    },
    {
      id: "vendor-cost-optimization",
      title: "Vendor Consolidation & Procurement Cost Overhaul",
      category: "Vendor & Cost",
      year: "2025",
      scope: "28 Vendors Consolidated to 12 Core Partners",
      summary:
        "Audited third-party logistics and facility vendors, restructured rate cards, and launched quarterly business review (QBR) scorecards.",
      headlineMetric: "₹1.4 Cr Saved/Yr",
      beforeMetric: { label: "Cost Variance", value: "+19% Overrun" },
      afterMetric: { label: "Post-Audit", value: "-21% Unit Cost" },
      progressPercent: 88,
      tags: ["Vendor Negotiation", "P&L Ownership", "QBR Scorecards", "Procurement"],
      details: {
        bottleneck:
          "Fragmented regional vendor contracts led to inconsistent pricing, duplicate retainers, and zero accountability on missed service commitments.",
        execution:
          "Conducted a 6-month spend audit, consolidated volume with 12 high-performing partners under SLA-linked penalty/bonus clauses, and introduced monthly invoice reconciliation.",
        stakeholders: "Finance Controller, Procurement, Legal, Regional Managers",
        deliverables: [
          "Master Service Agreement (MSA) SLA Framework",
          "100-Point Quarterly Vendor Scorecard",
          "Zero-based quarterly budget tracker",
        ],
        outcomes: [
          "Delivered ₹1.4 Cr in annualized operational savings",
          "Reduced vendor invoice discrepancies from 14% to under 1.5%",
          "Improved backup partner readiness during peak seasonal spikes",
        ],
      },
    },
    {
      id: "team-scaling-onboarding",
      title: "Multi-Shift Team Scaling & Productivity Framework",
      category: "Team & Scale",
      year: "2025",
      scope: "45-Member Operations Floor · 24/6 Coverage",
      summary:
        "Built a structured hiring rubric, 11-day onboarding academy, and transparent incentive KPIs while scaling floor headcount by 2x.",
      headlineMetric: "60% Faster Ramp-Up",
      beforeMetric: { label: "Ramp Time", value: "28 Days" },
      afterMetric: { label: "New Ramp", value: "11 Days" },
      progressPercent: 92,
      tags: ["People Leadership", "Workforce Planning", "Training", "CSAT Growth"],
      details: {
        bottleneck:
          "Rapid headcount growth caused inconsistent quality, high 90-day attrition (24%), and heavy reliance on senior leads for basic decisions.",
        execution:
          "Created role-specific certification checklists, paired new hires with floor mentors, and redesigned shift rosters around peak hourly volume curves.",
        stakeholders: "HR Talent Acquisition, Team Leads, Quality Assurance, Training",
        deliverables: [
          "11-Day Structured Operations Onboarding Playbook",
          "Hourly Volume-Based Shift & Break Roster",
          "Weekly 1-on-1 Coaching & KPI Review Template",
        ],
        outcomes: [
          "Cut new-hire ramp-up time from 28 days to 11 days",
          "Reduced early-tenure attrition from 24% to 9%",
          "Raised overall customer satisfaction (CSAT) to 4.8 / 5.0",
        ],
      },
    },
    {
      id: "inventory-utilization-control",
      title: "Resource Utilization & Shrinkage Control Initiative",
      category: "Vendor & Cost",
      year: "2024",
      scope: "Central Warehouse & Field Operations",
      summary:
        "Implemented weekly demand-capacity forecasting, cycle counts, and idle-time tracking to eliminate recurring resource wastage.",
      headlineMetric: "22% Lower Overhead",
      beforeMetric: { label: "Shrinkage", value: "4.6%" },
      afterMetric: { label: "Controlled", value: "0.9%" },
      progressPercent: 94,
      tags: ["Capacity Planning", "Inventory Control", "Lean Ops", "MIS Reporting"],
      details: {
        bottleneck:
          "Unplanned overtime and inventory shrinkage quietly eroded quarterly operating margins by nearly 5%.",
        execution:
          "Introduced rolling 4-week demand forecasts tied to staffing levels, weekly blind cycle audits, and automated exception alerts in weekly MIS reviews.",
        stakeholders: "Warehouse Supervisors, Finance, Planning Team",
        deliverables: [
          "4-Week Rolling Demand & Roster Model",
          "Weekly Shrinkage & Variance Audit SOP",
          "Executive Weekly MIS Summary Pack",
        ],
        outcomes: [
          "Reduced idle overhead and overtime spend by 22%",
          "Brought inventory shrinkage down from 4.6% to 0.9%",
          "Achieved 98.7% stock accuracy during annual external audit",
        ],
      },
    },
  ],

  // 4. Core Management Capabilities
  capabilityGroups: [
    {
      title: "Operations & Process Excellence",
      subtitle: "Building systems that run reliably at scale",
      items: [
        { name: "End-to-End SOP Architecture", level: "Core Strength" },
        { name: "SLA & KPI Governance", level: "Core Strength" },
        { name: "Lean / Six Sigma Process Improvement", level: "Practitioner" },
        { name: "Workforce & Shift Capacity Planning", level: "Core Strength" },
        { name: "Risk Mitigation & Escalation Handling", level: "Core Strength" },
      ],
    },
    {
      title: "Business, Finance & Vendors",
      subtitle: "Protecting unit economics & service quality",
      items: [
        { name: "P&L Ownership & Cost Budgeting", level: "Core Strength" },
        { name: "Vendor Sourcing & Contract Negotiation", level: "Core Strength" },
        { name: "Quarterly Business Reviews (QBRs)", level: "Core Strength" },
        { name: "Inventory & Supply Chain Coordination", level: "Proficient" },
        { name: "Executive MIS & Board Reporting", level: "Core Strength" },
      ],
    },
    {
      title: "Leadership & Operational Tools",
      subtitle: "Aligning people and data every single week",
      items: [
        { name: "Cross-Functional Team Management (45+)", level: "Core Strength" },
        { name: "Hiring, Onboarding & KPI Coaching", level: "Core Strength" },
        { name: "Advanced Excel & Financial Modeling", level: "Core Strength" },
        { name: "Power BI / Looker Studio Dashboards", level: "Proficient" },
        { name: "SAP / Zoho / Jira / Notion Ops Workflows", level: "Proficient" },
      ],
    },
  ],

  // 5. Operating Cadence (How I Manage)
  operatingSteps: [
    {
      step: "01",
      title: "Audit & Diagnose",
      description:
        "Spend time on the ground with teams, review raw operational data, and pinpoint true bottlenecks before changing anything.",
    },
    {
      step: "02",
      title: "Standardize Playbooks",
      description:
        "Document clear, practical SOPs with unambiguous ownership so execution never depends on guesswork or heroics.",
    },
    {
      step: "03",
      title: "Align Teams & Vendors",
      description:
        "Establish structured daily standups, escalation paths, and vendor scorecards that keep every stakeholder accountable.",
    },
    {
      step: "04",
      title: "Measure & Sustain",
      description:
        "Track leading KPIs weekly, review unit costs monthly, and coach team leads to continuously improve margins and CSAT.",
    },
  ],

  // 6. Career Experience Timeline
  experience: [
    {
      period: "2023 — Present",
      isCurrent: true,
      role: "Operations Manager",
      company: "Meridian Logistics & Services",
      location: "Jaipur, Rajasthan",
      roleSummary:
        "Leading multi-hub regional delivery, vendor governance, and full P&L accountability across high-volume fulfillment operations.",
      metrics: [
        { label: "Regional Scope", value: "3 Hubs" },
        { label: "Team Size", value: "45+ Staff" },
        { label: "Annual Budget", value: "₹18 Cr" },
      ],
      highlights: [
        "Direct end-to-end daily operations across 3 fulfillment hubs, lifting SLA adherence from 86.4% to 99.2%.",
        "Consolidated 28 vendor contracts into 12 SLA-backed partners, delivering ₹1.4 Cr in annual savings.",
        "Run weekly executive MIS reviews covering unit cost, turnaround time, and capacity forecasts.",
      ],
      focusTags: ["P&L Ownership", "SLA Governance", "Vendor QBRs", "Executive MIS"],
    },
    {
      period: "2021 — 2023",
      isCurrent: false,
      role: "Assistant Operations Manager",
      company: "ScaleOps Retail Pvt. Ltd.",
      location: "Delhi NCR",
      roleSummary:
        "Owned 24/6 shift floor execution, supervisor coaching, and standardized dispatch quality across high-growth retail operations.",
      metrics: [
        { label: "Shift Coverage", value: "24/6 Ops" },
        { label: "Floor Team", value: "30+ Staff" },
        { label: "TAT Reduction", value: "-29%" },
      ],
      highlights: [
        "Managed multi-shift supervisors and reduced order-to-dispatch turnaround time by 29%.",
        "Built an 11-day structured onboarding playbook, cutting new-hire ramp-up time by 60%.",
        "Standardized dispatch quality audits, lifting customer satisfaction (CSAT) to 4.8 / 5.0.",
      ],
      focusTags: ["Shift Planning", "SOP Rollout", "Onboarding", "Team Coaching"],
    },
    {
      period: "Est. May 2017 · Foundation",
      isCurrent: false,
      role: "Skill Development & Operations",
      company: "Aditya Skill Development Center",
      location: "Govindgarh, Ajmer, Rajasthan",
      roleSummary:
        "Started my career in skill development, community empowerment, and operations — turning early PMKVY registration hurdles into a sustainable hub through PMGDISHA (~3,000 citizens trained), CSC public services, free Classes 1–10 coaching, and live web/Google presence.",
      metrics: [
        { label: "Citizens Trained", value: "~3,000" },
        { label: "Gov Initiatives", value: "PMGDISHA · CSC" },
        { label: "CSC Center ID", value: "112225540019" },
      ],
      highlights: [
        "Established center operations near Bus Stand, Govindgarh (Ajmer 305201) and drove local marketing for PMKVY (NSDC), attracting 500+ applications within 10–15 days.",
        "Initiated PMGDISHA across nearby villages to sustain center operations, training ~3,000 individuals in essential digital literacy.",
        "Operated registered Common Service Centre (CSC ID: 112225540019, est. 01/05/2017) alongside free Classes 1–10 academic & spoken communication coaching.",
        "Built and maintained the center's live digital presence, including its Wix-based website, Google Business Profile, and Justdial listing.",
      ],
      verification: {
        credentialLabel: "CSC Center ID: 112225540019 · Reg. 01/05/2017",
        detailRoute: "#/aditya-skill-center",
        links: [
          {
            label: "Google Business Profile",
            url: "https://share.google/7JgXiukChbeaceh30",
          },
          {
            label: "Justdial Listing",
            url: "https://www.justdial.com/Ajmer/Aaditya-Skill-Center-Near-Rajeev-Gandhi-School-Govind-Garh/9999PX145-X145-170603184626-V1E2_BZDET",
          },
        ],
      },
      focusTags: [
        "Center Operations",
        "PMGDISHA & CSC",
        "Classes 1–10 Coaching",
        "Wix · GMB · Justdial",
      ],
    },
  ],

  // 7. Leadership Endorsements
  testimonials: [
    {
      quote:
        "Kamal brings rare calm and structure to fast-moving operations. When our regional SLA slipped during peak season, he diagnosed the root cause in days and brought adherence above 99% within a quarter.",
      author: "Vikramaditya Nair",
      title: "VP of Operations, Meridian Services",
    },
    {
      quote:
        "He treats operational budgets like his own business. His vendor consolidation and MIS discipline directly saved over ₹1.4 Cr while actually improving partner service quality.",
      author: "Meenakshi Iyer",
      title: "Head of Finance & Strategy",
    },
  ],

  // 8. Work & Professional Life Gallery
  // Replace image paths below with your own photos placed inside public/gallery/
  gallery: [
    {
      id: "morning-kpi-standup",
      title: "Morning Floor Standup & KPI Briefing",
      category: "Floor Leadership",
      location: "Jaipur Regional Hub",
      date: "2026",
      image: "/gallery/ops-briefing.jpg",
      caption:
        "Aligning shift leads on daily dispatch SLAs, exception queues, and peak-hour staffing before floor handover.",
    },
    {
      id: "hub-dispatch-walkthrough",
      title: "Regional Fulfillment Hub Walkthrough",
      category: "Hub Operations",
      location: "Jaipur Hub 02",
      date: "2026",
      image: "/gallery/hub-walkthrough.jpg",
      caption:
        "On-the-ground process audit and live tablet dispatch review to eliminate bottlenecks across outbound lanes.",
    },
    {
      id: "operations-planning-desk",
      title: "SOP Design & Weekly MIS Planning",
      category: "Strategy & QBR",
      location: "Executive Workspace",
      date: "2025",
      image: "/gallery/workspace-strategy.jpg",
      caption:
        "Structuring weekly SLA variance trackers, shift rosters, and continuous improvement playbooks.",
    },
  ],

  // 9. Graphic Design Portfolio (Posters, Banners, Cover Images, Blog Thumbnails)
  // To showcase your real design files: place them inside public/graphics/
  // and set `image: "/graphics/your-filename.jpg"` on any item below.
  graphicsWork: [
    {
      id: "summit-event-poster",
      title: "Operations Excellence Summit — Event Poster",
      category: "Posters",
      dimensions: "1080 × 1350 px",
      year: "2026",
      tools: ["Adobe Photoshop", "Illustrator"],
      previewType: "poster-summit",
      image: "", // Optional: e.g. "/graphics/poster-1.jpg"
      brief:
        "High-contrast editorial event poster built with bold typographic hierarchy, keynote speaker callouts, and brand-aligned golden accents for print & social circulation.",
    },
    {
      id: "campaign-launch-poster",
      title: "Product & Seasonal Campaign Poster",
      category: "Posters",
      dimensions: "1080 × 1440 px",
      year: "2025",
      tools: ["Illustrator", "Canva Pro"],
      previewType: "poster-campaign",
      image: "",
      brief:
        "Promotional visual poster balancing clean focal framing, badge hierarchy, and scannable offer call-to-action for retail and digital displays.",
    },
    {
      id: "web-hero-banner",
      title: "E-Commerce & SaaS Promotional Web Banner",
      category: "Banners",
      dimensions: "1920 × 640 px",
      year: "2026",
      tools: ["Photoshop", "Figma"],
      previewType: "banner-web",
      image: "",
      brief:
        "Wide-format homepage hero and festive campaign banner engineered for fast visual scanning across desktop and mobile responsive crops.",
    },
    {
      id: "linkedin-brand-cover",
      title: "Executive LinkedIn & Brand Cover System",
      category: "Cover Images",
      dimensions: "1584 × 396 px",
      year: "2026",
      tools: ["Figma", "Canva Pro"],
      previewType: "cover-executive",
      image: "",
      brief:
        "Cohesive LinkedIn profile header and company page cover system designed around safe-zone alignment so profile avatars never obstruct key messaging.",
    },
    {
      id: "ops-blog-thumbnails",
      title: "Operations & Leadership Blog Thumbnail Series",
      category: "Blog Thumbnails",
      dimensions: "1200 × 630 px",
      year: "2026",
      tools: ["Figma", "Photoshop"],
      previewType: "thumb-ops",
      image: "",
      brief:
        "Modular 16:9 article thumbnail template system created for weekly LinkedIn newsletters, Medium essays, and internal SOP playbooks.",
    },
    {
      id: "growth-blog-thumbnails",
      title: "Supply Chain & Cost Insights — Editorial Thumbnails",
      category: "Blog Thumbnails",
      dimensions: "1280 × 720 px",
      year: "2025",
      tools: ["Canva Pro", "Illustrator"],
      previewType: "thumb-growth",
      image: "",
      brief:
        "Data-driven thumbnail visual language pairing clean stat callouts with distinct category color strips for higher click-through rates.",
    },
  ],

  // 10. Tools & Software Stack (Edit/add tools you use daily)
  toolsStack: [
    {
      name: "Microsoft Excel",
      short: "XLS",
      category: "Analytics & MIS",
      useCase: "MIS, Pivot Models & P&L",
      level: "Daily Driver",
      accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      name: "Google Sheets",
      short: "GS",
      category: "Analytics & MIS",
      useCase: "Live Trackers & Shift Rosters",
      level: "Daily Driver",
      accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      name: "Power BI",
      short: "PBI",
      category: "Analytics & MIS",
      useCase: "KPI & Executive Dashboards",
      level: "Advanced",
      accent: "bg-amber-50 text-amber-800 border-amber-200",
    },
    {
      name: "Notion",
      short: "NT",
      category: "Analytics & MIS",
      useCase: "SOP Wiki & Ops Playbooks",
      level: "Daily Driver",
      accent: "bg-stone-100 text-slate-800 border-stone-300",
    },
    {
      name: "SAP / ERP",
      short: "SAP",
      category: "Operations & ERP",
      useCase: "Inventory, POs & Dispatch",
      level: "Advanced",
      accent: "bg-sky-50 text-sky-700 border-sky-200",
    },
    {
      name: "Zoho Ops & CRM",
      short: "ZH",
      category: "Operations & ERP",
      useCase: "Vendor & Escalation Workflows",
      level: "Advanced",
      accent: "bg-amber-50 text-amber-800 border-amber-200",
    },
    {
      name: "Jira",
      short: "JR",
      category: "Operations & ERP",
      useCase: "SLA Queues & Issue Tracking",
      level: "Proficient",
      accent: "bg-sky-50 text-sky-700 border-sky-200",
    },
    {
      name: "Asana",
      short: "AS",
      category: "Operations & ERP",
      useCase: "Cross-Team Rollout Plans",
      level: "Proficient",
      accent: "bg-orange-50 text-orange-700 border-orange-200",
    },
    {
      name: "Adobe Photoshop",
      short: "Ps",
      category: "Graphic Design",
      useCase: "Posters, Banners & Retouching",
      level: "Advanced",
      accent: "bg-sky-50 text-sky-800 border-sky-200",
    },
    {
      name: "Adobe Illustrator",
      short: "Ai",
      category: "Graphic Design",
      useCase: "Vector Posters & Brand Assets",
      level: "Advanced",
      accent: "bg-orange-50 text-orange-800 border-orange-200",
    },
    {
      name: "Canva Pro",
      short: "Cv",
      category: "Graphic Design",
      useCase: "Social Covers & Thumbnails",
      level: "Daily Driver",
      accent: "bg-teal-50 text-teal-700 border-teal-200",
    },
    {
      name: "Figma",
      short: "Fg",
      category: "Graphic Design",
      useCase: "Web Banners & Layout Systems",
      level: "Proficient",
      accent: "bg-amber-50 text-amber-800 border-amber-200",
    },
  ],
};
