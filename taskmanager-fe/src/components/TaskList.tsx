import type { Task } from '@/types/task';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
}

export function TaskList({ tasks, onDelete, onEdit }: TaskListProps) {
    if (tasks.length === 0) {
  return (
    <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
      <p className="text-lg font-medium text-slate-700">No tasks yet</p>
      <p className="mt-2 text-sm text-slate-500">
        Create your first task to get started.
      </p>
    </div>
  );
}
  return (
    <div className="mt-8 space-y-4">
        
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
