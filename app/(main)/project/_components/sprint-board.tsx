"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarLoader } from "react-spinners";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import useFetch from "@/hooks/user-fetch";

import statuses from "@/data/status";
import { getIssuesForSprint, updateIssueOrder } from "@/actions/issues";

import SprintManager from "./sprint-manager";
import IssueCreationDrawer from "./create-issue";
import IssueCard from "@/components/issue-card";
import BoardFilters from "./board-filters";

function reorder<T>(list: T[], startIndex: number, endIndex: number): T[] {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);

  return result;
}

interface SprintBoardProps {
  sprints: any[];
  projectId: string;
  orgId: string;
}

export default function SprintBoard({ sprints, projectId, orgId }: SprintBoardProps) {
  const [currentSprint, setCurrentSprint] = useState(
    sprints.find((spr: any) => spr.status === "ACTIVE") || sprints[0]
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  const {
    loading: issuesLoading,
    error: issuesError,
    fn: fetchIssues,
    data: issues,
    setData: setIssues,
  } = useFetch(getIssuesForSprint);

  const [filteredIssues, setFilteredIssues] = useState<any[] | undefined>(undefined);

  // Update filteredIssues when issues change (initial load or refresh)
  useEffect(() => {
    if (issues) {
      setFilteredIssues(issues);
    }
  }, [issues]);

  const handleFilterChange = useCallback((newFilteredIssues: any) => {
    setFilteredIssues(newFilteredIssues);
  }, []);

  useEffect(() => {
    if (currentSprint.id) {
      fetchIssues(currentSprint.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSprint.id]);

  const handleAddIssue = (status: string) => {
    setSelectedStatus(status);
    setIsDrawerOpen(true);
  };

  const handleIssueCreated = () => {
    fetchIssues(currentSprint.id);
  };

  const {
    fn: updateIssueOrderFn,
    loading: updateIssuesLoading,
    error: updateIssuesError,
  } = useFetch(updateIssueOrder);

  const onDragEnd = async (result: any) => {
    if (currentSprint.status === "PLANNED") {
      toast.warning("Start the sprint to update board");
      return;
    }
    if (currentSprint.status === "COMPLETED") {
      toast.warning("Cannot update board after sprint end");
      return;
    }
    const { destination, source } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const newOrderedData = [...(issues || [])];

    // source and destination list
    const sourceList = newOrderedData.filter(
      (list) => list.status === source.droppableId
    );

    const destinationList = newOrderedData.filter(
      (list) => list.status === destination.droppableId
    );

    if (source.droppableId === destination.droppableId) {
      const reorderedCards = reorder(
        sourceList,
        source.index,
        destination.index
      );

      reorderedCards.forEach((card: any, i) => {
        card.order = i;
      });
    } else {
      // remove card from the source list
      const [movedCard] = sourceList.splice(source.index, 1);

      // assign the new list id to the moved card
      (movedCard as any).status = destination.droppableId;

      // add new card to the destination list
      destinationList.splice(destination.index, 0, movedCard);

      sourceList.forEach((card: any, i) => {
        card.order = i;
      });

      // update the order for each card in destination list
      destinationList.forEach((card: any, i) => {
        card.order = i;
      });
    }

    const sortedIssues = newOrderedData.sort((a: any, b: any) => a.order - b.order);
    setIssues(sortedIssues);

    updateIssueOrderFn(sortedIssues);
  };

  if (issuesError) return <div>Error loading issues</div>;

  return (
    <div className="flex flex-col gap-8 mt-8">
      <div className="bg-linear-to-r from-slate-800/40 to-slate-800/20 rounded-xl border border-slate-700/50 p-6 backdrop-blur-sm hover:border-slate-600/50 transition-all">
        <SprintManager
          sprint={currentSprint}
          setSprint={setCurrentSprint}
          sprints={sprints}
          projectId={projectId}
        />
      </div>

      {issues && !issuesLoading && (
        <div className="mb-4 bg-slate-800/20 rounded-lg p-4 backdrop-blur-sm">
          <BoardFilters issues={issues} onFilterChange={handleFilterChange} />
        </div>
      )}

      {updateIssuesError && (
        <p className="text-red-500 mt-2">{(updateIssuesError as any)?.message}</p>
      )}
      {(updateIssuesLoading || issuesLoading) && (
        <BarLoader className="mt-4" width={"100%"} color="#36d7b7" />
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-linear-to-br from-slate-800/30 via-slate-900/20 to-slate-800/30 p-8 rounded-xl border border-slate-700/50 backdrop-blur-sm shadow-lg">
          {statuses.map((column) => (
            <Droppable key={column.key} droppableId={column.key}>
              {(provided: any) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="space-y-3 bg-linear-to-b from-slate-800/50 to-slate-900/50 rounded-lg p-4 min-h-96 border border-slate-700/60 backdrop-blur-sm hover:border-slate-600/60 transition-all"
                >
                  <h3 className="font-semibold mb-2 text-center">
                    {column.name}
                  </h3>
                  <div className="space-y-2 flex-1">
                    {(filteredIssues || [])
                      .filter((issue: any) => issue.status === column.key)
                      .map((issue: any, index: number) => (
                        <Draggable
                          key={issue.id}
                          draggableId={issue.id}
                          index={index}
                          isDragDisabled={updateIssuesLoading}
                        >
                          {(provided: any, snapshot: any) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`transition-all ${snapshot.isDragging ? 'opacity-50' : ''}`}
                            >
                              <IssueCard
                                issue={issue}
                                onDelete={() => fetchIssues(currentSprint.id)}
                                onUpdate={(updated: any) =>
                                  setIssues((issues: any) =>
                                    issues.map((issue: any) => {
                                      if (issue.id === updated.id) return updated;
                                      return issue;
                                    })
                                  )
                                }
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                  </div>
                  {provided.placeholder}
                  {column.key === "TODO" &&
                    currentSprint.status !== "COMPLETED" && (
                      <Button
                        variant="ghost"
                        className="w-full text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 mt-2"
                        onClick={() => handleAddIssue(column.key)}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Create Issue
                      </Button>
                    )}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      <IssueCreationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        sprintId={currentSprint.id}
        status={selectedStatus || "TODO"}
        projectId={projectId}
        onIssueCreated={handleIssueCreated}
        orgId={orgId}
      />
    </div>
  );
}