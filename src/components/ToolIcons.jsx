import { Wrench } from "lucide-react";

const iconRenderers = {
  "Microsoft Excel": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect x="6" y="3" width="15" height="18" rx="2" fill="#21A366" />
      <path d="M6 15h15v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-4z" fill="#185C37" />
      <rect x="13" y="3" width="8" height="6" rx="1" fill="#33C481" />
      <rect x="13" y="9" width="8" height="6" fill="#107C41" />
      <rect x="2" y="6.5" width="11" height="11" rx="2" fill="#107C41" />
      <path
        d="M5.1 9.5L7.5 12l-2.4 2.5h1.55l1.55-1.7 1.55 1.7h1.55L8.9 12l2.4-2.5H9.75L8.2 11.2 6.65 9.5H5.1z"
        fill="#fff"
      />
    </svg>
  ),

  "Google Sheets": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path
        d="M14.5 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6.5L14.5 2z"
        fill="#0F9D58"
      />
      <path d="M14.5 2v4.5H19L14.5 2z" fill="#87CEAC" />
      <rect
        x="7.5"
        y="10.5"
        width="9"
        height="7.5"
        rx="0.8"
        fill="none"
        stroke="#fff"
        strokeWidth="1.4"
      />
      <path d="M7.5 14h9M12 10.5V18" stroke="#fff" strokeWidth="1.3" />
    </svg>
  ),

  "Power BI": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect x="14" y="3" width="6" height="18" rx="1.5" fill="#C87D04" />
      <rect x="9" y="7.5" width="6" height="13.5" rx="1.5" fill="#E6AD10" />
      <rect x="4" y="12" width="6" height="9" rx="1.5" fill="#F2C811" />
    </svg>
  ),

  Notion: () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path
        d="M4.5 5.4L14.8 3.6c.8-.1 1.3.1 1.8.5l2.7 2c.3.2.4.4.4.7v11.6c0 .8-.3 1.2-1.1 1.3l-11 1.7c-.7.1-1.1 0-1.5-.5L4 18.2c-.3-.4-.5-.8-.5-1.4V6.8c0-.8.3-1.3 1-1.4z"
        fill="#fff"
        stroke="#0F172A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 17.5V9.2h1.6l4 5.5V9.2h1.5v8.3h-1.5l-4.1-5.6v5.6H9z"
        fill="#0F172A"
      />
    </svg>
  ),

  "SAP / ERP": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path d="M2 5h20l-6 14H2V5z" fill="#0070F2" rx="2" />
      <text
        x="4.2"
        y="15.2"
        fill="#FFFFFF"
        fontFamily="Arial, sans-serif"
        fontWeight="800"
        fontSize="8.2"
        letterSpacing="-0.3"
      >
        SAP
      </text>
    </svg>
  ),

  "Zoho Ops & CRM": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <g transform="rotate(-8 6 12)">
        <rect x="2.2" y="7.5" width="5.2" height="5.2" rx="1.1" fill="#E42527" />
      </g>
      <g transform="rotate(6 11 11)">
        <rect x="7.4" y="6.2" width="5.2" height="5.2" rx="1.1" fill="#089949" />
      </g>
      <g transform="rotate(-6 15 13)">
        <rect x="11.6" y="10.2" width="5.2" height="5.2" rx="1.1" fill="#226DB4" />
      </g>
      <g transform="rotate(8 19 10)">
        <rect x="16.4" y="7.2" width="5.2" height="5.2" rx="1.1" fill="#F9B21D" />
      </g>
    </svg>
  ),

  Jira: () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path
        d="M20.3 3H11.5a4 4 0 0 0 4 4h1.6v1.5a4 4 0 0 0 4 4V3.8a.8.8 0 0 0-.8-.8z"
        fill="#2684FF"
      />
      <path
        d="M15.9 7.4H7.1a4 4 0 0 0 4 4h1.6v1.5a4 4 0 0 0 4 4V8.2a.8.8 0 0 0-.8-.8z"
        fill="#0052CC"
      />
      <path
        d="M11.5 11.8H2.7a4 4 0 0 0 4 4h1.6v1.5a4 4 0 0 0 4 4v-8.7a.8.8 0 0 0-.8-.8z"
        fill="#2684FF"
      />
    </svg>
  ),

  Asana: () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <circle cx="12" cy="7.2" r="3.6" fill="#F06A6A" />
      <circle cx="6.8" cy="16.3" r="3.6" fill="#F06A6A" />
      <circle cx="17.2" cy="16.3" r="3.6" fill="#F06A6A" />
    </svg>
  ),

  "Adobe Photoshop": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#001E36" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill="#31A8FF"
        fontFamily="Arial, sans-serif"
        fontWeight="800"
        fontSize="10.2"
      >
        Ps
      </text>
    </svg>
  ),

  "Adobe Illustrator": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#330000" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill="#FF9A00"
        fontFamily="Arial, sans-serif"
        fontWeight="800"
        fontSize="10.2"
      >
        Ai
      </text>
    </svg>
  ),

  "Canva Pro": () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <defs>
        <linearGradient id="canvaGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="55%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#canvaGrad)" />
      <path
        d="M15.4 9.5c-.7-1.1-1.7-1.6-2.9-1.6-2.4 0-4.3 2.1-4.3 4.6 0 2.3 1.6 3.7 3.7 3.7 1.4 0 2.6-.7 3.3-1.8"
        fill="none"
        stroke="#fff"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  ),

  Figma: () => (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" fill="#F24E1E" />
      <path d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" fill="#FF7262" />
      <path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" fill="#A259FF" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83" />
    </svg>
  ),
};

export default function ToolIcon({ name }) {
  const render = iconRenderers[name];
  if (render) {
    return render();
  }
  return <Wrench className="h-5 w-5 text-amber-700" aria-hidden="true" />;
}
