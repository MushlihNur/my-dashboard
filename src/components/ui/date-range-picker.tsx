"use client"

import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { Button } from "./button"
import { CalendarIcon } from "lucide-react"
import { Calendar, type Precision } from "./calendar"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { useState } from "react"

type Value = Date | null | [Date | null, Date | null]

export interface DateRange {
  from?: Date
  to?: Date
}

const DISPLAY: Record<Precision, string> = {
  day: "dd MMM yyyy",
  month: "MMM yyyy",
  year: "yyyy",
}

interface DateRangePickerProps {
  value: DateRange | undefined
  onChange: (range: DateRange | undefined) => void
  className?: string
  precision?: Precision
}

export default function DateRangePicker({
  value,
  onChange,
  className,
  precision = "day",
}: DateRangePickerProps) {
  const [open, setOpen] = useState(false)
  const display = DISPLAY[precision]

  const calendarValue: Value = value?.from
    ? [value.from, value.to ?? null]
    : null

  function handleChange(v: Value) {
    if (!Array.isArray(v)) {
      onChange(v ? { from: v } : undefined)
      return
    }
    const [from, to] = v
    onChange(from ? { from, to: to ?? undefined } : undefined)
    if (from && to) setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "justify-start text-left font-normal bg-white border-c4 text-c3 hover:bg-c1 cursor-pointer",
            !value && "text-slate-400",
            className
          )}
        >
          <CalendarIcon size={16} className="mr-2 text-c2" />
          {value?.from ? (
            value.to ? (
              <>
                {format(value.from, display)} – {format(value.to, display)}
              </>
            ) : (
              format(value.from, display)
            )
          ) : (
            "Pick a date range"
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-white border-c4" align="start">
        <Calendar
          precision={precision}
          selectRange
          allowPartialRange
          value={calendarValue}
          onChange={handleChange}
        />
      </PopoverContent>
    </Popover>
  )
}