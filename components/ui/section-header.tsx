"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  description?: string
  className?: string
  titleClassName?: string
  align?: "left" | "center"
}

export function SectionHeader({ title, description, className, titleClassName, align = "center" }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10", align === "center" ? "text-center" : "text-left", className)}>
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.4 }}
        className={cn("flex flex-col", align === "center" ? "items-center" : "items-start")}>
        <h2 className={cn("text-3xl font-bold tracking-tight text-foreground", titleClassName)}>{title}</h2>
        <motion.span className="mt-2 block h-0.5 rounded-full bg-primary"
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ transformOrigin: align === "center" ? "center" : "left", width: align === "center" ? 80 : 64 }} />
      </motion.div>
      {description && <motion.p className={cn("mt-4 text-lg text-muted-foreground max-w-2xl", align === "center" && "mx-auto")}
        initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.15 }}>{description}</motion.p>}
    </div>
  )
}
