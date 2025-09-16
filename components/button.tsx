// components/Button.tsx
"use client";

import clsx from "clsx";
import type { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    variant?: "solid" | "outline";
    size?: "md" | "lg";
    onClick?: () => void;
    href?: string;
    type?: "button" | "submit";
}

export default function Button({
    children,
    variant = "solid",
    size = "md",
    onClick,
    href,
    type = "button",
}: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";

    const sizeStyles = {
        md: "text-sm px-4 h-9",
        lg: "text-base px-6 h-11",
    }[size];

    const variantStyles = {
        solid: "bg-base-content  text-background hover:bg-foreground/70",
        outline:
            " text-foreground bg-btn shadow-border-small hover:bg-base-200/30",
    }[variant];

    const className = clsx(baseStyles, sizeStyles, variantStyles);

    if (href) {
        return (
            <a href={href} className={className}>
                {children}
            </a>
        );
    }

    return (
        <button type={type} onClick={onClick} className={className}>
            {children}
        </button>
    );
}
