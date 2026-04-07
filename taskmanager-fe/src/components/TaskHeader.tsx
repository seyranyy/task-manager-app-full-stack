interface TaskHeaderProps {
  action?: React.ReactNode;
}

export function TaskHeader({ action }: TaskHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Task Manager
        </h1>
        <p className="mt-3 text-base text-slate-600">
          Manage your tasks with React and Spring Boot.
        </p>
      </div>

      {action && <div className="self-end">{action}</div>}
    </div>
  );
}