'use client';

import * as React from 'react';
import { startOfYear, addDays, format } from 'date-fns';
import frLocale from 'date-fns/locale/fr';
import { Calendar as CalendarIcon } from 'lucide-react';
import { DateRange } from 'react-day-picker';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

type DatePickerWithRangeProps = {
  className?: React.HTMLAttributes<HTMLDivElement>;
  date?: DateRange;
  setDate?: (date: DateRange) => void;
};

export function DatePickerWithRange({
  className,
  date,
  setDate,
}: DatePickerWithRangeProps) {
  React.useEffect(() => {
    console.log('date', date);
  }, [date]);

  return (
    <div className={cn('grid gap-2', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={'outline'}
            // className={cn("w-[300px] justify-start text-left font-normal", !date && "text-muted-foreground")}
            className={cn(
              'w-fit justify-start border-2 text-left font-normal sm:text-lg',
              !date && 'text-muted-foreground',
            )}
          >
            <CalendarIcon className="mr-2 h-5 w-5" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, 'dd LLLL y', { locale: frLocale })} -{' '}
                  {format(date.to, 'dd LLLL y', { locale: frLocale })}
                </>
              ) : (
                format(date.from, 'dd LLLL y', { locale: frLocale })
              )
            ) : (
              <span>Choisissez une date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
