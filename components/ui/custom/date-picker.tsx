"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { fr } from "date-fns/locale";

export type DatePickerProps = {
  className?: string;
  selectedDate?: Date;
  onDateChange?: (date: Date) => void;
};
export function DatePicker({ className, selectedDate, onDateChange }: DatePickerProps) {
  const [date, setDate] = React.useState<Date>(selectedDate);

  React.useEffect(() => {
    setDate(selectedDate);
  }, [selectedDate]);

  function handleDateChange(date: Date) {
    setDate(date);
    onDateChange?.(date);
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn("flex justify-between text-left font-normal", !date && "text-muted-foreground", className)}
        >
          {date ? format(date, "PPP", { locale: fr }) : <span>JJ / MM / AAAA</span>}
          <CalendarIcon className="mr-2 h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar mode="single" selected={date} onSelect={handleDateChange} initialFocus />
      </PopoverContent>
    </Popover>
  );
}
