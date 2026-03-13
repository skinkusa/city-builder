import type { SVGProps } from 'react';

const WoodcutterIcon = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M4 22h16" />
    <path d="m4 16 8-8 8 8" />
    <path d="M4 16v6" />
    <path d="M12 10v12" />
    <path d="M20 16v6" />
    <path d="M14 12h4" />
    <path d="M8 12H6" />
    <path d="M10 18h4" />
  </svg>
);

export default WoodcutterIcon;
