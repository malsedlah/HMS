import * as React from 'react';

export const GoldenSwanLogo = (props: React.SVGProps<SVGSVGElement>) => (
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
      <path d="M12 2C8.686 2 6 4.686 6 8c0 2.21 1.79 4 4 4 .552 0 1.08-.086 1.583-.243M12 2c3.314 0 6 2.686 6 6s-2.686 6-6 6" />
      <path d="M12 14c-3.314 0-6 2.686-6 6h12c0-3.314-2.686-6-6-6Z" />
      <path d="M12 8a4 4 0 0 0-4 4" />
      <path d="M18 8c0-2.034-1.07-3.8-2.677-4.881" />
      <path d="M6 8c0-2.034 1.07-3.8 2.677-4.881" />
    </svg>
);
