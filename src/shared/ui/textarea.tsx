import * as React from "react";
import { cn } from "../lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[96px] w-full resize-none rounded-xl border-0 bg-white/80 backdrop-blur-md px-4 py-3 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/75 transition-colors hover:bg-white/95 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-destructive/30",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
