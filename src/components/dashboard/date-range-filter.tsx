"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { DateRange } from "react-day-picker";
import { parseISO, format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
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
  const [query, setQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleAiFilter = async () => {
    if (!query) return;
    setIsProcessing(true);
    try {
      const response = await fetch('/api/genkit/dateRangeFlow', {
        method: 'POST',
        body: JSON.stringify({ input: query }),
      });
      if (!response.ok) {
        throw new Error('AI service failed');
      }
      const result = await response.json();
      const from = parseISO(result.output.from);
      const to = parseISO(result.output.to);
      setDate({ from, to });
      onDateRangeChange({ from, to });
    } catch (error) {
      toast({
        title: "Error Processing Query",
        description: "Could not understand the date range. Please try a different query or use the calendar.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleDateSelect = (selectedDate: DateRange | undefined) => {
    setDate(selectedDate);
    if(selectedDate?.from && selectedDate?.to) {
        onDateRangeChange({from: selectedDate.from, to: selectedDate.to});
    }
  }
  
  const handleClear = () => {
      setDate(undefined);
      setQuery("");
      onDateRangeChange(null);
  }

  return (
    <div className={cn("flex w-full sm:w-auto items-center gap-2", className)}>
      <div className="flex-grow flex items-center gap-1">
        <Input
            placeholder="e.g., 'past week' or 'today'"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={disabled || isProcessing}
            onKeyDown={(e) => e.key === 'Enter' && handleAiFilter()}
        />
        <Button onClick={handleAiFilter} disabled={disabled || isProcessing} size="sm">
            {isProcessing ? <Loader2 className="h-4 w-4 animate-spin"/> : "AI"}
        </Button>
      </div>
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
