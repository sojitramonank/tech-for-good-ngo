import type { ComponentProps } from "react"
import { cva,type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
const badgeVariants=cva("inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",{variants:{variant:{default:"bg-primary/10 text-primary",secondary:"bg-muted text-muted-foreground",success:"bg-emerald-100 text-emerald-800",warning:"bg-amber-100 text-amber-800",destructive:"bg-red-100 text-red-800",outline:"border text-foreground"}},defaultVariants:{variant:"secondary"}})
export function Badge({className,variant,...props}:ComponentProps<"span">&VariantProps<typeof badgeVariants>){return <span data-slot="badge" className={cn(badgeVariants({variant}),className)} {...props}/>}
