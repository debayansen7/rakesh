import { useStore } from '@nanostores/react';
import { $taskQueue } from '@platform/shared-store';

export function TaskQueueWidget() {
  const tasks = useStore($taskQueue);

  return (
    <div className="ops-rounded-lg ops-border ops-border-slate-200 ops-p-3">
      <h3 className="ops-text-sm ops-font-semibold">Task Queue</h3>
      {tasks.length === 0 ? (
        <p className="ops-mt-1 ops-text-xs ops-text-slate-400">No tasks queued.</p>
      ) : (
        <ul className="ops-mt-2 ops-space-y-1 ops-text-xs">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'ops-line-through ops-text-slate-400' : ''}>
              {task.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
