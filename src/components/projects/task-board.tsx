"use client";

import { useMutation } from "@tanstack/react-query";
import { CalendarDays, GripVertical } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { RecordActions } from "@/components/records/record-actions";
import { StatusBadge } from "@/components/common/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { Task, TaskStatus } from "@/types/domain";

const taskColumns: Array<{ key: TaskStatus; title: string }> = [
  { key: "todo", title: "To do" },
  { key: "in_progress", title: "In progress" },
  { key: "review", title: "In review" },
  { key: "done", title: "Done" },
];

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const [localTasks, setLocalTasks] = useState(tasks);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [activeLane, setActiveLane] = useState<TaskStatus | null>(null);

  const updateMutation = useMutation({
    mutationFn: async ({ taskId, status }: { taskId: string; status: TaskStatus }) => {
      const response = await fetch("/api/workspace/tasks/status", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ taskId, status }),
      });

      const json = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(json.error ?? "Could not update task");
      }
    },
    onError: (error) => {
      setLocalTasks(tasks);
      toast.error("Could not move task", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
    },
  });

  const tasksByColumn = useMemo(
    () =>
      taskColumns.map((column) => ({
        ...column,
        items: localTasks.filter((task) => task.status === column.key),
      })),
    [localTasks],
  );

  const moveTask = (taskId: string, nextStatus: TaskStatus) => {
    const previous = localTasks;

    setLocalTasks((current) =>
      current.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: nextStatus,
            }
          : task,
      ),
    );

    updateMutation.mutate(
      { taskId, status: nextStatus },
      {
        onError: (error) => {
          setLocalTasks(previous);
          toast.error("Could not move task", {
            description: error instanceof Error ? error.message : "Unknown error",
          });
        },
      },
    );
  };

  return (
    <ScrollArea className="w-full rounded-[32px]">
      <div className="flex min-w-max gap-4 pb-2">
        {tasksByColumn.map((column) => (
          <Card
            key={column.key}
            className={cn(
              "w-[280px] shrink-0 transition sm:w-[300px] lg:w-[320px]",
              activeLane === column.key && "ring-2 ring-sky-200",
            )}
            onDragOver={(event) => {
              event.preventDefault();
              setActiveLane(column.key);
            }}
            onDragLeave={() => setActiveLane(null)}
            onDrop={(event) => {
              event.preventDefault();
              setActiveLane(null);
              const taskId = event.dataTransfer.getData("text/task-id") || draggedTaskId;
              if (taskId) {
                moveTask(taskId, column.key);
              }
              setDraggedTaskId(null);
            }}
          >
            <CardHeader>
              <CardTitle>{column.title}</CardTitle>
              <CardDescription>{column.items.length} tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {column.items.length === 0 ? (
                <div className="rounded-[20px] border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-400">
                  Drop a task here
                </div>
              ) : null}
              {column.items.map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(event) => {
                    setDraggedTaskId(task.id);
                    event.dataTransfer.setData("text/task-id", task.id);
                    event.dataTransfer.effectAllowed = "move";
                  }}
                  onDragEnd={() => {
                    setDraggedTaskId(null);
                    setActiveLane(null);
                  }}
                  className="flex items-center gap-2 rounded-[16px] border border-slate-200 bg-slate-50 px-3 py-2"
                >
                  <GripVertical className="size-4 shrink-0 text-slate-300" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-950">{task.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                      <CalendarDays className="size-3" />
                      <span className="truncate">due {task.dueAt}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <StatusBadge value={task.priority} />
                    <RecordActions
                      entity="task"
                      record={task}
                      compact
                      onUpdated={(updated) =>
                        setLocalTasks((current) =>
                          current.map((item) => (item.id === task.id ? (updated as Task) : item)),
                        )
                      }
                      onDeleted={(id) =>
                        setLocalTasks((current) => current.filter((item) => item.id !== id))
                      }
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
}
