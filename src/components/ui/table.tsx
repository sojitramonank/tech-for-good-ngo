import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"
export function Table({className,...props}:ComponentProps<"table">){return <div className="overflow-x-auto"><table className={cn("w-full text-left text-sm",className)} {...props}/></div>}
export function TableHeader(props:ComponentProps<"thead">){return <thead className="bg-muted/70 text-muted-foreground text-xs" {...props}/>}
export function TableBody(props:ComponentProps<"tbody">){return <tbody {...props}/>}
export function TableRow({className,...props}:ComponentProps<"tr">){return <tr className={cn("border-b last:border-0 hover:bg-muted/40 align-top",className)} {...props}/>}
export function TableHead(props:ComponentProps<"th">){return <th scope="col" className="px-5 py-3 font-medium whitespace-nowrap" {...props}/>}
export function TableCell({className,...props}:ComponentProps<"td">){return <td className={cn("px-5 py-4",className)} {...props}/>}
