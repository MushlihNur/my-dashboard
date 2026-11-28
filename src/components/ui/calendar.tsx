"use client"

import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import ReactCalendar, { type CalendarProps } from "react-calendar"
import "./calendar.css"

export type Precision = "day" | "month" | "year"

const MAX_DETAIL = { day: "month", month: "year", year: "decade" } as const

export type CalendarComponentProps = Omit<CalendarProps, "maxDetail"> & {
  precision?: Precision
}

function Calendar({
  precision = "day",
  className,
  ...props
}: CalendarComponentProps) {
  return (
    <ReactCalendar 
      className={cn("rc", className)}
      maxDetail={MAX_DETAIL[precision]}
      locale="en-GB"
      prevLabel={<ChevronLeft size={16} />}
      nextLabel={<ChevronRight size={16} />}
      prev2Label={<ChevronsLeft size={16} />}
      next2Label={<ChevronsRight size={16} />}
      {...props}
    />
  )
}

export { Calendar }