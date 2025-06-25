import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <svg
    className={cn("w-8 h-8", className)}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 4V20H20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 8V16H12C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8H8Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default Logo;
