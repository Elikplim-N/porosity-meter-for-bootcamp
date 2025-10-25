"use client";

import { useState } from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";

interface DateRangeFilterProps {
  onDateRangeChange: (range: { from: Date; to: Date } | null) => void;
  disabled: boolean;
  className?: string;
}

export default function DateRangeFilter({
  onDateRangeChange,
  disabled,
  className,
}: DateRangeFilterProps) {
  const [date, setDate] = useState<DateRange | undefined>(undefined);
  
  const handleDateSelect = (selectedDate: DateRange | undefined) => {
    setDate(selectedDate);
    if(selectedDate?.from && selectedDate?.to) {
        onDateRangeChange({from: selectedDate.from, to: selectedDate.to});
    }
  }
  
  const handleClear = () => {
      setDate(undefined);
      onDateRangeChange(null);
  }

  return (
    <div className={cn("flex w-full sm:w-auto items-center gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-full sm:w-[260px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
            disabled={disabled}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={handleDateSelect}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
      <Button variant="ghost" onClick={handleClear} disabled={disabled}>Clear</Button>
    </div>
  );
}
