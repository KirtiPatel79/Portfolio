"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientBorderCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Use gradient border (primary → muted) */
  gradient?: boolean;
  /** Optional animation on scroll */
  animate?: boolean;
}

/**
 * Card with optional gradient border. 21st.dev-style component.
 * Uses theme tokens (--primary, --muted, --background, --card).
 */
export function GradientBorderCard({
  children,
  className,
  gradient = true,
  animate = true,
  ...props
}: GradientBorderCardProps) {
  const Wrapper = animate ? motion.div : "div";
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true } as const,
        transition: { duration: 0.4 },
      }
    : {};

  return (
    <Wrapper
      className={cn(
        "rounded-xl p-[1px]",
        gradient &&
          "bg-gradient-to-br from-primary/30 via-primary/10 to-muted/20 dark:from-primary/20 dark:via-primary/5 dark:to-muted/10",
        !gradient && "border border-border bg-transparent",
        className
      )}
      {...wrapperProps}
      {...props}
    >
      <div className="h-full w-full rounded-xl bg-card text-card-foreground shadow-sm">
        {children}
      </div>
    </Wrapper>
  );
}
