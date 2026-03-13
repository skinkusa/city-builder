import type { SVGProps } from 'react';

const QuarryIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M20.5 11H19V7h-4V3H9v4H5v4H3.5" />
    <path d="M20.5 11 22 21H2l1.5-10" />
    <path d="M9 11v4" />
    <path d="M15 11v4" />
  </svg>
);

export default QuarryIcon;
