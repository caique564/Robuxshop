import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "special"
  className?: string
  children?: React.ReactNode
  [key: string]: any
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider transition-colors focus:outline-none"
  
  const variants = {
    default: "bg-indigo-600 text-white",
    secondary: "bg-zinc-800 text-zinc-300",
    destructive: "bg-red-500/20 text-red-500",
    success: "bg-emerald-500/20 text-emerald-400",
    warning: "bg-amber-500/20 text-amber-400",
    outline: "border border-zinc-700 text-zinc-300",
    special: "bg-indigo-500/20 text-indigo-400",
  }

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props} />
  )
}

export { Badge }
