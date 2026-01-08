"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import IssueDetailsDialog from "./issue-details-dialog";
import UserAvatar from "./user-avatar";
import { useRouter } from "next/navigation";

const priorityColor: Record<string, string> = {
  LOW: "border-green-600",
  MEDIUM: "border-yellow-300",
  HIGH: "border-orange-400",
  URGENT: "border-red-400",
};

export default function IssueCard({
  issue,
  showStatus = false,
  onDelete = () => {},
  onUpdate = () => {},
}: {
  issue: any;
  showStatus?: boolean;
  onDelete?: (...args: any[]) => void;
  onUpdate?: (...args: any[]) => void;
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const router = useRouter();

  const onDeleteHandler = (...params: any[]) => {
    router.refresh();
    onDelete(...params);
  };

  const onUpdateHandler = (...params: any[]) => {
    router.refresh();
    onUpdate(...params);
  };

  const created = formatDistanceToNow(new Date(issue.createdAt), {
    addSuffix: true,
  });

  return (
    <>
      <Card
        className="cursor-pointer hover:shadow-lg transition-all bg-slate-700/50 border-slate-600 hover:bg-slate-700 hover:border-slate-500"
        onClick={() => setIsDialogOpen(true)}
      >
        <CardHeader
          className={`border-t-4 ${priorityColor[issue.priority]} pb-3`}
        >
          <CardTitle className="text-sm font-semibold line-clamp-2">{issue.title}</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-2 py-2">
          {showStatus && <Badge variant="secondary" className="text-xs">{issue.status}</Badge>}
          <Badge variant="outline" className="text-xs">
            {issue.priority}
          </Badge>
        </CardContent>
        <CardFooter className="flex flex-col items-start space-y-2 pt-2 pb-3">
          <UserAvatar user={issue.assignee} />

          <div className="text-xs text-gray-400 w-full">Created {created}</div>
        </CardFooter>
      </Card>

      {isDialogOpen && (
        <IssueDetailsDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          issue={issue}
          onDelete={onDeleteHandler}
          onUpdate={onUpdateHandler}
          borderCol={priorityColor[issue.priority]}
        />
      )}
    </>
  );
}