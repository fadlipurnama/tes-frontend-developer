import { ButtonHTMLAttributes, ReactNode } from "react";

export const buttonStyles = (
  variant: "primary" | "outline" | "ghost" | "warn",
  size: "sm" | "md" | "lg" | "xl",
  className: string,
) => {
  const baseStyles =
    "flex items-center justify-center gap-4 transition-all rounded-md";

  const variants: Record<"primary" | "outline" | "ghost" | "warn", string> = {
    primary: "border-1 border-primary bg-primary text-slate-50 hover:bg-primary/80",
    outline:
      "border-1 border-primary text-primary hover:bg-primary/80 hover:text-slate-50",
    ghost:
      "border-1 border-accent/60 bg-accent/60 text-slate-50 hover:bg-primary",
    warn: "border-1 bg-red-400 border-red-400 text-slate-50 hover:bg-red-600",
  };

  const sizes: Record<"sm" | "md" | "lg" | "xl", string> = {
    sm: "px-2 py-1.5 text-sm",
    md: "px-4 py-1.5",
    lg: "px-6 py-3",
    xl: "px-8 py-4",
  };

  return `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "warn";
  size?: "sm" | "md" | "lg" | "xl";
  type?: "button" | "submit";
  className?: string;
  isPending?: boolean;
}

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  isPending = false,
  ...props
}: ButtonProps) => (
  <button
    disabled={isPending}
    className={`
    ${buttonStyles(variant, size, className)}
    ${isPending ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
  `}
    {...props}
  >
    {isPending && (
      // Spinner SVG sederhana yang berputar (animate-spin)
      <svg
        className="animate-spin h-5 w-5 text-current"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
    )}
    {children}
  </button>
);
