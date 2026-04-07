import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface AddTaskDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  status: string;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
  onStatusChange: (status: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function AddTaskDialog({
  isOpen,
  onOpenChange,
  title,
  description,
  status,
  onTitleChange,
  onDescriptionChange,
  onStatusChange,
  onSubmit,
}: AddTaskDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="bg-sky-100 text-slate-900 border-sky-200 hover:bg-sky-200 px-6 py-3 text-lg"
        >
          + Add Task
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
          />

          <Textarea
            placeholder="Task description"
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
          />

          <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-slate-500"
          >
            <option value="TODO">TODO</option>
            <option value="IN_PROGRESS">IN PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>

          <Button type="submit">Save Task</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}