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
    location: "Gurugram / Delhi NCR, India · Pan-India & Hybrid",
    email: "kamal.yadav@opsleadership.in",
    phone: "+91 98XXX XXXXX",
    resumeUrl: "#contact", // Replace with your PDF resume path e.g. "/Rohan-Verma-Resume.pdf"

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
      location: "Gurugram",
      scopeBadge: "3 Regional Hubs · 45+ Team · ₹18 Cr Budget",
      highlights: [
        "Direct end-to-end daily operations across 3 fulfillment hubs, lifting SLA adherence from 86.4% to 99.2%.",
        "Consolidated 28 vendor contracts into 12 SLA-backed partners, delivering ₹1.4 Cr in annual savings.",
        "Run weekly executive MIS reviews covering unit cost, turnaround time, and capacity forecasts.",
      ],
      focusTags: ["P&L Ownership", "SLA Governance", "Vendor QBRs"],
    },
    {
      period: "2021 — 2023",
      isCurrent: false,
      role: "Assistant Operations Manager",
      company: "ScaleOps Retail Pvt. Ltd.",
      location: "Delhi NCR",
      scopeBadge: "24/6 Shift Operations · 30+ Associates",
      highlights: [
        "Managed multi-shift supervisors and reduced order-to-dispatch turnaround time by 29%.",
        "Built an 11-day structured onboarding playbook, cutting new-hire ramp-up time by 60%.",
        "Standardized dispatch quality audits, lifting customer satisfaction (CSAT) to 4.8 / 5.0.",
      ],
      focusTags: ["Shift Planning", "SOP Rollout", "Team Coaching"],
    },
    {
      period: "2019 — 2021",
      isCurrent: false,
      role: "Senior Operations Executive / Team Lead",
      company: "Apex Supply Solutions",
      location: "Noida",
      scopeBadge: "Enterprise Accounts · 15-Member Floor Team",
      highlights: [
        "Supervised daily floor allocations, client escalation resolution, and weekly partner scorecards.",
        "Introduced blind inventory cycle counts that brought shrinkage down from 4.6% to 0.9%.",
      ],
      focusTags: ["Floor Execution", "Escalation Mgmt", "Inventory Audits"],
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
};
