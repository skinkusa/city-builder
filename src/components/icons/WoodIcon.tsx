import type { SVGProps } from 'react';

const WoodIcon = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M4.6 11.2 11.2 4.6a2 2 0 0 1 2.8 0l6.6 6.6a2 2 0 0 1 0 2.8L13.4 22.4a2 2 0 0 1-2.8 0L4.6 14a2 2 0 0 1 0-2.8z" />
    <path d="m10.5 5.5.7.7" />
    <path d="m14 9 .7.7" />
    <path d="m6.5 12.5.7.7" />
    <path d="m10 16 .7.7" />
  </svg>
);

export default WoodIcon;
