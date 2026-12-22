import * as React from "react";
import { cn } from "../lib/utils";
import { Label } from "./label";

export const FieldGroup: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => <div className={cn("flex flex-col gap-4", className)} {...props} />;

export const Field: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => <div className={cn("flex flex-col gap-1.5", className)} {...props} />;

export const FieldLabel = Label;
