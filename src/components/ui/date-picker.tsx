"use client"

import { cn } from "@/lib/utils"
import { format, parseISO } from "date-fns"
import { useState } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { Button } from "./button"
import { Calendar, type Precision } from "./calendar"
import { CalendarIcon } from "lucide-react"

type Value = Date | null | [Date | null, Date | null]

const FORMATS: Record<Precision, { value: string; display: string }> = {
  day: { value: "yyyy-MM-dd", display: "dd MMM yyyy" },
  month: { value: "yyyy-MM", display: "MMM yyyy" },
  year: { value: "yyyy", display: "yyyy" },
}

interface DatePickerProps {
  label?: string
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
  precision?: Precision
}

export default function DatePicker({
  label,
  value,
  onChange,
  placeholder = "Pick a date",
  className,
  precision = "day",
}: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const fmt = FORMATS[precision]
  const selected = value ? parseISO(value) : null
  const today = new Date()

  function handleChange(v: Value) {
    const date = Array.isArray(v) ? v[0] : v
    if (!date) return
    onChange?.(format(date, fmt.value))
    setOpen(false)
  }

  function handleToday() {
    onChange?.(format(today, fmt.value))
    setOpen(false)
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-sm font-medium text-c3">{label}</label>
      )}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "justify-start text-left font-normal bg-white border-c4 text-c3 hover:bg-c1 cursor-pointer w-full",
              !value && "text-slate-400"
            )}
          >
            <CalendarIcon size={16} className="mr-2 text-c2 shrink-0" />
            {selected ? format(selected, fmt.display) : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 bg-white border-c4" align="start">
          <Calendar
            precision={precision}
            value={selected}
            onChange={handleChange}
          />

          <div className="px-3 pb-3 border-t border-c4 pt-2">
            <button
              type="button"
              onClick={handleToday}
              className="w-full text-xs font-medium text-c2 hover:text-c3 hover:bg-c1 py-1.5 rounded-lg transition cursor-pointer"
            >
              Today — {format(today, fmt.display)}
            </button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}