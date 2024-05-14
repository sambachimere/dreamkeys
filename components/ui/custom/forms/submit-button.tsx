"use client";

import { useFormStatus } from "react-dom";
import { type ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = ComponentProps<"button"> & {
  pendingText?: string;
  className?: string;
  variant?: any;
};

export function SubmitButton({ children, pendingText, className, variant, ...props }: Props) {
  const { pending, action } = useFormStatus();

  const isPending = pending && action === props.formAction;

  return (
    <Button {...props} type="submit" aria-disabled={pending} className={cn(className)} variant={variant}>
      {isPending ? pendingText : children}
    </Button>
  );
}
