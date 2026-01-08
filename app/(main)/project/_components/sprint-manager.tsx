"use client";

import { useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import { BarLoader } from "react-spinners";
import { formatDistanceToNow, isAfter, isBefore, format } from "date-fns";

import useFetch from "@/hooks/user-fetch";
import { useRouter, useSearchParams } from "next/navigation";

import { updateSprintStatus } from "@/actions/sprint";

interface SprintManagerProps {
  sprint: any;
  setSprint: (sprint: any) => void;
  sprints: any[];
  projectId: string;
}

export default function SprintManager({
  sprint,
  setSprint,
  sprints,
  projectId,
}: SprintManagerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isInitialized = useRef(false);

  const {
    fn: updateStatus,
    loading,
    error,
    data: updatedStatus,
  } = useFetch(updateSprintStatus);

  const startDate = new Date(sprint.startDate);
  const endDate = new Date(sprint.endDate);
  const now = new Date();

  // Use sprint.status directly instead of local state to avoid sync issues
  const status = sprint.status;

  const canStart =
    isBefore(now, endDate) && isAfter(now, startDate) && status === "PLANNED";

  const canEnd = status === "ACTIVE";

  const handleStatusChange = useCallback(async (newStatus: string) => {
    updateStatus(sprint.id, newStatus);
  }, [sprint.id, updateStatus]);

  // Handle status update response
  useEffect(() => {
    if (updatedStatus && updatedStatus.success) {
      setSprint({
        ...sprint,
        status: updatedStatus.sprint.status,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updatedStatus?.success, updatedStatus?.sprint?.status]);

  const getStatusText = useCallback(() => {
    if (status === "COMPLETED") {
      return `Sprint Ended`;
    }
    if (status === "ACTIVE" && isAfter(now, endDate)) {
      return `Overdue by ${formatDistanceToNow(endDate)}`;
    }
    if (status === "PLANNED" && isBefore(now, startDate)) {
      return `Starts in ${formatDistanceToNow(startDate)}`;
    }
    return null;
  }, [status, now, endDate, startDate]);

  // Handle URL-based sprint selection only on initial mount
  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;
    
    const sprintId = searchParams.get("sprint");
    if (sprintId && sprintId !== sprint.id) {
      const selectedSprint = sprints.find((s: any) => s.id === sprintId);
      if (selectedSprint) {
        setSprint(selectedSprint);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSprintChange = useCallback((value: string) => {
    if (value === sprint.id) return; // Prevent unnecessary updates
    
    const selectedSprint = sprints.find((s: any) => s.id === value);
    if (selectedSprint) {
      setSprint(selectedSprint);
      router.replace(`/project/${projectId}?sprint=${value}`, { scroll: false });
    }
  }, [sprint.id, sprints, setSprint, router, projectId]);

  return (
    <>
      <div className="flex justify-between items-center gap-4">
        <Select value={sprint.id} onValueChange={handleSprintChange}>
          <SelectTrigger className="bg-slate-950 self-start">
            <SelectValue placeholder="Select Sprint" />
          </SelectTrigger>
          <SelectContent>
            {sprints.map((s: any) => (
              <SelectItem key={s.id} value={s.id}>
                {s.name} ({format(s.startDate, "MMM d, yyyy")} to{" "}
                {format(s.endDate, "MMM d, yyyy")})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {canStart && (
          <Button
            onClick={() => handleStatusChange("ACTIVE")}
            disabled={loading}
            className="bg-green-900 text-white"
          >
            Start Sprint
          </Button>
        )}
        {canEnd && (
          <Button
            onClick={() => handleStatusChange("COMPLETED")}
            disabled={loading}
            variant="destructive"
          >
            End Sprint
          </Button>
        )}
      </div>
      {loading && <BarLoader width={"100%"} className="mt-2" color="#36d7b7" />}
      {getStatusText() && (
        <Badge variant="secondary" className="mt-3 ml-1 self-start">
          {getStatusText()}
        </Badge>
      )}
    </>
  );
}