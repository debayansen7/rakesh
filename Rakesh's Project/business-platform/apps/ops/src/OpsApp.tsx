import { useStore } from '@nanostores/react';
import { $moduleProps } from '@platform/shared-store';
import { TaskQueueWidget } from './widgets/TaskQueueWidget';
import { ShiftStatusWidget } from './widgets/ShiftStatusWidget';

export function OpsApp() {
  const moduleProps = useStore($moduleProps);

  return (
    <div className="ops-space-y-3">
      <h2 className="ops-text-lg ops-font-semibold">Day-to-Day Operations</h2>
      {moduleProps && (
        <p className="ops-text-sm ops-text-slate-500">
          Business {moduleProps.businessId} · role: {moduleProps.role}
        </p>
      )}
      <div className="ops-grid ops-grid-cols-2 ops-gap-3">
        <ShiftStatusWidget />
        <TaskQueueWidget />
      </div>
    </div>
  );
}
