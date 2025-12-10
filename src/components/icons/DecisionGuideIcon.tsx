export const DecisionGuideIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5" // Reverted to 1.5
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Prancheta */}
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <path d="M9 2v4h6V2" />
    {/* Itens de check / árvore */}
    <path d="M8 10h2" />
    <path d="M8 14h2" />
    <path d="M8 18h2" />
    <path d="M16 10l-2 2" /> {/* Check estilizado */}
    <path d="M16 14l-2 2" />
  </svg>
);
