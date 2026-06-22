import { useStore } from '@nanostores/react';
import { $shiftStatus } from '@platform/shared-store';

export function ShiftStatusWidget() {
  const shift = useStore($shiftStatus);

  return (
    <div className="ops-rounded-lg ops-border ops-border-slate-200 ops-p-3">
      <h3 className="ops-text-sm ops-font-semibold">Shift Status</h3>
      {shift.shiftId ? (
        <p className="ops-mt-1 ops-text-xs ops-text-slate-500">
          {shift.staffOnDuty} staff on duty since{' '}
          {new Date(shift.startedAt).toLocaleTimeString()}
        </p>
      ) : (
        <p className="ops-mt-1 ops-text-xs ops-text-slate-400">No active shift.</p>
      )}
    </div>
  );
}
