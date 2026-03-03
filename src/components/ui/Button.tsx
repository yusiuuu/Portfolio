"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { motion } from "framer-motion";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean;
    variant?: "default" | "outline" | "ghost" | "link";
    size?: "default" | "sm" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";

        const baseStyles =
            "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

        const variants = {
            default: "bg-accent-teal text-text-main hover:bg-accent-teal/90 shadow-sm",
            outline:
                "border border-primary-surface bg-transparent hover:bg-primary-surface text-text-main",
            ghost: "hover:bg-primary-surface hover:text-text-main text-text-muted",
            link: "text-accent-teal underline-offset-4 hover:underline",
        };

        const sizes = {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8 text-base",
            icon: "h-10 w-10",
        };

        return (
            <motion.div whileTap={{ scale: 0.98 }} className="inline-block">
                <Comp
                    className={cn(baseStyles, variants[variant], sizes[size], className)}
                    ref={ref}
                    {...props}
                />
            </motion.div>
        );
    }
);

Button.displayName = "Button";

export { Button };
