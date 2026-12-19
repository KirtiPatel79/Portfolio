import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  description?: string
  className?: string
  titleClassName?: string
  align?: "left" | "center"
}

export function SectionHeader({ title, description, className, titleClassName, align = "left" }: SectionHeaderProps) {
  return (
    <div className={cn("mb-8", align === "center" ? "text-center" : "text-left", className)}>
      <h2 className={cn("text-3xl font-semibold tracking-[-0.035em] text-foreground", titleClassName)}>{title}</h2>
      {description && <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>}
    </div>
  )
}
