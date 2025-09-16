// components/Offscreen.tsx
'use client';

// 1. Import CSSProperties from React
import { useState, useCallback, cloneElement, isValidElement, FC, ReactElement, CSSProperties } from "react";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";

interface OffscreenProps {
    children: ReactElement;
    rootMargin?: string;
}

// We no longer need the separate Placeholder interface

export const Offscreen: FC<OffscreenProps> = ({ children, rootMargin = "2000px" }) => {
    // 2. Change the state's type from Placeholder to CSSProperties
    const [placeholder, setPlaceholder] = useState<CSSProperties>();

    const { observe, unobserve } = useIntersectionObserver(rootMargin);

    const ref = useCallback(
        (node: HTMLElement | null) => {
            unobserve();

            if (node) {
                observe(node, ({ isIntersecting }) => {
                    if (!isIntersecting) {
                        const { width, height } = node.getBoundingClientRect();
                        const { margin } = getComputedStyle(node);
                        // This object is already a valid CSSProperties object, so no change is needed here.
                        setPlaceholder({ width, height, margin });
                    } else {
                        setPlaceholder(undefined);
                    }
                });
            }
        },
        [observe, unobserve],
    );

    return !placeholder ? (
        cloneElement(children, { ref })
    ) : (
        // The `placeholder` state now perfectly matches the expected type for `style`
        <div ref={ref} style={placeholder} />
    );
};