import * as React from "react";

export function ARArrowIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      style={{
        transform: "perspective(150px) rotateX(45deg)",
        ...props.style,
      }}
    >
        <defs>
            <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor: "hsl(var(--primary) / 0.8)"}} />
                <stop offset="100%" style={{stopColor: "hsl(var(--primary) / 0.3)"}} />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>
      <path
        d="M12 2L19.0711 9.07107L16.9497 11.1924L13 7.24264V22H11V7.24264L7.05025 11.1924L4.92893 9.07107L12 2Z"
        fill="url(#arrowGradient)"
        stroke="hsl(var(--primary))"
        strokeWidth="0.5"
        filter="url(#glow)"
      />
    </svg>
  );
}
