import type { SVGProps } from 'react';

const StoneIcon = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M12 2L3 8v8l9 6 9-6V8L12 2z" />
    <path d="M3 8l9 6 9-6" />
    <path d="M12 2v20" />
  </svg>
);

export default StoneIcon;
