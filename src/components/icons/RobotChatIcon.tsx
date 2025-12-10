export const RobotChatIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none" // Keep main SVG fill none
    stroke="currentColor" // Keep main SVG stroke for the bubble
    strokeWidth="1.5" // Consistent strokeWidth
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Simplified Chat Bubble */}
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    {/* Robot Face within the bubble */}
    <circle cx="9.5" cy="8" r="0.75" /> {/* Left eye - adjusted position and radius */}
    <circle cx="14.5" cy="8" r="0.75" /> {/* Right eye - adjusted position and radius */}
    <path d="M10 11.5a2 2 0 0 0 4 0" /> {/* Mouth - adjusted position */}
  </svg>
);
