type IconProps = {
  size?: number;
  className?: string;
};

const defaultSize = 18;

function iconProps(size: number) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true
  } as const;
}

export function MailIcon({ size = defaultSize, className }: IconProps) {
  return (
    <svg {...iconProps(size)} className={className}>
      <path
        d="M4 7.5C4 6.67 4.67 6 5.5 6h13c.83 0 1.5.67 1.5 1.5v9c0 .83-.67 1.5-1.5 1.5h-13C4.67 18 4 17.33 4 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m5 7 7 5 7-5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon({ size = defaultSize, className }: IconProps) {
  return (
    <svg {...iconProps(size)} className={className}>
      <rect
        x="5.5"
        y="10.5"
        width="13"
        height="10"
        rx="2.2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M8.5 10.5V8.2a3.5 3.5 0 1 1 7 0v2.3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EyeIcon({ size = defaultSize, className }: IconProps) {
  return (
    <svg {...iconProps(size)} className={className}>
      <path
        d="M2.5 12S6.1 6.5 12 6.5s9.5 5.5 9.5 5.5-3.6 5.5-9.5 5.5S2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function EyeOffIcon({ size = defaultSize, className }: IconProps) {
  return (
    <svg {...iconProps(size)} className={className}>
      <path
        d="M3 3 21 21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M10.8 6.7a8.4 8.4 0 0 1 1.2-.1c5.9 0 9.5 5.4 9.5 5.4a18.9 18.9 0 0 1-3.4 3.9M6.9 9.6A19 19 0 0 0 2.5 12s3.6 5.5 9.5 5.5a9.5 9.5 0 0 0 3.2-.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.6 13.6a2.2 2.2 0 0 1-3.1-3.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function UserIcon({ size = defaultSize, className }: IconProps) {
  return (
    <svg {...iconProps(size)} className={className}>
      <circle cx="12" cy="8.2" r="3.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5.3 18.5a6.7 6.7 0 0 1 13.4 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BranchIcon({ size = defaultSize, className }: IconProps) {
  return (
    <svg {...iconProps(size)} className={className}>
      <path
        d="M4.8 20V8.5L12 5l7.2 3.5V20M9 20v-4h6v4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4 20h16" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function RoleIcon({ size = defaultSize, className }: IconProps) {
  return (
    <svg {...iconProps(size)} className={className}>
      <path
        d="M12 4.8 5.8 7.4v4.1c0 3.7 2.6 6.5 6.2 7.7 3.6-1.2 6.2-4 6.2-7.7V7.4L12 4.8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="m9.3 12.2 1.7 1.7 3.7-3.7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
