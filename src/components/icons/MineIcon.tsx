import type { SVGProps } from 'react';

const MineIcon = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="m22 7-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2" />
    <path d="M2 11h20" />
    <path d="m2 16 3-3 4 4 4-4 3 3" />
    <path d="M2 19h20" />
  </svg>
);

export default MineIcon;
