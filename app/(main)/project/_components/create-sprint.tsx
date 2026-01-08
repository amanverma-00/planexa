"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card, CardContent } from "@/components/ui/card";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { CalendarIcon } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { format, addDays } from "date-fns";

import { sprintSchema } from "@/app/lib/validators";
import useFetch from "@/hooks/user-fetch";
import { createSprint } from "@/actions/sprint";
import { z } from "zod";
import { DateRange } from "react-day-picker";

type SprintFormData = z.infer<typeof sprintSchema>;

interface SprintCreationFormProps {
  projectTitle: string;
  projectKey: string;
  projectId: string;
  sprintKey: number;
}

export default function SprintCreationForm({
  projectTitle,
  projectKey,
  projectId,
  sprintKey,
}: SprintCreationFormProps) {
  const [showForm, setShowForm] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange>({
    from: new Date(),
    to: addDays(new Date(), 14),
  });
  const router = useRouter();

  const { loading: createSprintLoading, fn: createSprintFn } =
    useFetch(createSprint);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SprintFormData>({
    resolver: zodResolver(sprintSchema),
    defaultValues: {
      name: `${projectKey}-${sprintKey}`,
      startDate: dateRange.from,
      endDate: dateRange.to,
    },
  });

  const onSubmit = async (data: SprintFormData) => {
    await createSprintFn(projectId, {
      ...data,
      startDate: dateRange.from || new Date(),
      endDate: dateRange.to || addDays(new Date(), 14),
    });
    setShowForm(false);
    router.refresh(); // Refresh the page to show updated data
  };

  return (
    <>
      <div className="flex justify-between items-start gap-4 mb-8">
        <div className="flex-1">
          <h1 className="text-5xl font-bold gradient-title">
            {projectTitle}
          </h1>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          variant={!showForm ? "default" : "destructive"}
        >
          {!showForm ? "Create New Sprint" : "Cancel"}
        </Button>
      </div>
      {showForm && (
        <Card className="pt-4 mb-8 bg-slate-800/40 border-slate-700/50 backdrop-blur-sm shadow-lg">
          <CardContent>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex gap-4 items-end"
            >
              <div className="flex-1">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-1"
                >
                  Sprint Name
                </label>
                <Input
                  id="name"
                  {...register("name")}
                  readOnly
                  className="bg-slate-950"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">
                  Sprint Duration
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal bg-slate-950 ${
                        !dateRange && "text-muted-foreground"
                      }`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.from && dateRange.to ? (
                        format(dateRange.from, "LLL dd, y") +
                        " - " +
                        format(dateRange.to, "LLL dd, y")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-96 bg-slate-900 p-6"
                    align="start"
                  >
                    <DayPicker
                      classNames={{
                        months: "flex flex-col gap-4",
                        month: "space-y-4",
                        caption: "flex justify-between items-center px-2 py-2 text-lg font-semibold text-white",
                        head_row: "flex gap-2 text-sm font-semibold text-slate-300 mb-2",
                        head_cell: "w-12 h-10 flex items-center justify-center",
                        row: "flex gap-2 justify-center",
                        cell: "w-12 h-12 flex items-center justify-center",
                        day_button: "w-12 h-12 p-0 font-medium rounded hover:bg-slate-700 transition-colors",
                        chevron: "fill-blue-500 w-5 h-5",
                        range_start: "bg-blue-700 text-white rounded-l",
                        range_end: "bg-blue-700 text-white rounded-r",
                        range_middle: "bg-blue-500/30 text-white",
                        today: "border-2 border-blue-700 bg-blue-900/30",
                      }}
                      mode="range"
                      disabled={[{ before: new Date() }]}
                      selected={dateRange}
                      onSelect={(range) => {
                        if (range?.from && range?.to) {
                          setDateRange(range);
                        }
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <Button type="submit" disabled={createSprintLoading}>
                {createSprintLoading ? "Creating..." : "Create Sprint"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </>
  );
}