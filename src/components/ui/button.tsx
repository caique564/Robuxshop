import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "white"
  size?: "default" | "sm" | "lg" | "icon"
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Component = asChild ? "span" : "button"
    
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-full text-xs font-bold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-[#09090b] uppercase"
    
    const variants = {
      default: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/20",
      destructive: "bg-red-500 text-white hover:bg-red-600",
      outline: "border border-zinc-700 bg-transparent hover:bg-zinc-800 text-zinc-100",
      secondary: "bg-zinc-800 text-zinc-100 hover:bg-zinc-700",
      ghost: "hover:bg-zinc-800 hover:text-zinc-100 text-zinc-300",
      link: "text-indigo-400 underline-offset-4 hover:underline normal-case text-sm",
      white: "bg-white text-black hover:bg-zinc-200",
    }
    
    const sizes = {
      default: "h-9 px-6 py-2",
      sm: "h-8 px-4",
      lg: "h-11 px-8 text-sm",
      icon: "h-10 w-10 !rounded-xl",
    }

    return (
      <Component
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
