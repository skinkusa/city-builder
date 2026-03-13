import type { SVGProps } from 'react';

const BronzeIcon = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M12 2L4 7l8 5 8-5-8-5z" />
    <path d="M4 7v10l8 5 8-5V7" />
  </svg>
);

export default BronzeIcon;
