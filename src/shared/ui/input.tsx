import * as React from "react";
import { cn } from "../lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "flex h-11 w-full rounded-xl border-0 bg-white/80 backdrop-blur-md px-4 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/75 transition-colors hover:bg-white/95 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-destructive/30",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
