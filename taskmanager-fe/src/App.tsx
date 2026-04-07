import { TaskHeader } from "@/components/TaskHeader";
import { TaskList } from "@/components/TaskList";
import { AddTaskDialog } from "@/components/AddTaskDialog";
import { EditTaskDialog } from "@/components/EditTaskDialog";
import type { FormEvent } from "react";
import { useEffect, useState } from 'react';
import type { Task } from './types/task';


function App() {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [status, setStatus] = useState("TODO");

  const fetchTasks = () => {
  fetch("http://localhost:8080/tasks")
    .then((res) => res.json())
    .then((data) => setTasks(data));
};

useEffect(() => {
  fetchTasks();
}, []);

 const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const response = await fetch("http://localhost:8080/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      description,
      status,
    }),
  });

  if (!response.ok) return;

setTitle("");
setDescription("");
setIsAddDialogOpen(false);
fetchTasks();
};
      const handleDelete = async (id: number) => {

      const response = await fetch(`http://localhost:8080/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) return;

      fetchTasks();
    };



    const startEdit = (task: Task) => {
      setTitle(task.title);
      setStatus(task.status);
      setDescription(task.description);
      setEditingTaskId(task.id);
      setIsEditDialogOpen(true);
    };
     const handleUpdate = async (event: React.FormEvent<HTMLFormElement>) => {
          event.preventDefault();

          if (editingTaskId === null) return;

          const response = await fetch(`http://localhost:8080/tasks/${editingTaskId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              title,
              description,
              status,
            }),
          });

          if (!response.ok) return;

          setTitle("");
          setDescription("");
          setEditingTaskId(null);
          setIsEditDialogOpen(false);
          fetchTasks();
        };
  return (
  <main className="min-h-screen bg-slate-100 p-8">
    <div className="mx-auto max-w-4xl">
      <div className="rounded-2xl bg-white p-8 shadow-sm">
        <TaskHeader
          action={
            <AddTaskDialog
              isOpen={isAddDialogOpen}
              onOpenChange={setIsAddDialogOpen}
              title={title}
              description={description}
              status={status}
              onTitleChange={setTitle}
              onDescriptionChange={setDescription}
              onStatusChange={setStatus}
              onSubmit={handleSubmit}
            />
          }
        />

        <EditTaskDialog
          isOpen={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          title={title}
          description={description}
          status={status}
          onTitleChange={setTitle}
          onDescriptionChange={setDescription}
          onStatusChange={setStatus}
          onSubmit={handleUpdate}
        />

        <TaskList
          tasks={tasks}
          onDelete={handleDelete}
          onEdit={startEdit}
        />
      </div>
    </div>
  </main>
);

}

export default App;