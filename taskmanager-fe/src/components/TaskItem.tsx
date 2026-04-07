import type { Task } from '@/types/task';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface TaskItemProps {
  task: Task;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

export function TaskItem({ task, onDelete, onEdit }: TaskItemProps) {
const formattedStatus =
  task.status === "IN_PROGRESS"
    ? "In Progress"
    : task.status === "TODO"
    ? "Todo"
    : task.status === "DONE"
    ? "Done"
    : task.status;
 const formattedDate = new Date(task.createdAt).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    });
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-900">{task.title}</h2>
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-sm ${
                task.status === "TODO"
                ? "bg-green-100 text-green-700"
                : task.status === "IN_PROGRESS"
                ? "bg-yellow-100 text-yellow-700"
                : task.status === "DONE"
                ? "bg-red-100 text-red-700"
                : "bg-slate-200 text-slate-700"
            }`}
            >
            {formattedStatus}
            </span>
          <AlertDialog>
  <AlertDialogTrigger asChild>
    <button
      type="button"
      className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700 hover:bg-red-200"
    >
      Delete
    </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the task.
                </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => onDelete(task.id)}>
                    Delete
                </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
            </AlertDialog>
          <button
            onClick={() => onEdit(task)}
            className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700 hover:bg-blue-200"
          >
            Edit
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-600">{task.description}</p>
      <p className="mt-3 text-xs text-slate-500">Created at: {formattedDate}</p>
    </div>
  );
}
