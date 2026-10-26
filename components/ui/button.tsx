import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.985]",
  {
    variants: {
      variant: {
        primary:
          "border border-white/30 bg-primary text-primary-foreground shadow-[0_8px_22px_rgba(22,119,255,0.22)] hover:bg-primary-hover hover:shadow-[0_10px_28px_rgba(22,119,255,0.3)]",
        default:
          "border border-white/30 bg-primary text-primary-foreground shadow-[0_8px_22px_rgba(22,119,255,0.22)] hover:bg-primary-hover hover:shadow-[0_10px_28px_rgba(22,119,255,0.3)]",
        secondary:
          "border border-border bg-surface-strong text-text shadow-sm hover:border-primary/35 hover:bg-primary/5 hover:text-primary",
        outline:
          "border border-border bg-transparent text-text hover:border-primary/35 hover:bg-primary/5 hover:text-primary",
        ghost: "bg-transparent text-text hover:bg-primary/8 hover:text-primary",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:brightness-95",
        link: "h-auto bg-transparent p-0 text-primary underline decoration-1 underline-offset-4 hover:decoration-2",
      },
      size: {
        sm: "h-9 px-3 text-xs",
        default: "h-10 px-4 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-6 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
