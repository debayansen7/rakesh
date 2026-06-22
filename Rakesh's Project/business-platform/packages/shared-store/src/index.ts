import { atom, map } from 'nanostores';
import type { ModuleProps } from '@platform/module-contracts';

/**
 * Mirrors the ModuleProps the host injected, so any composable widget
 * mounted by the ops remote can read auth/business context without
 * re-threading props through every widget tree.
 */
export const $moduleProps = atom<ModuleProps | null>(null);

export interface ShiftStatus {
  shiftId: string;
  startedAt: number;
  staffOnDuty: number;
}

export const $shiftStatus = map<ShiftStatus>({
  shiftId: '',
  startedAt: 0,
  staffOnDuty: 0,
});

export interface TaskQueueItem {
  id: string;
  label: string;
  done: boolean;
}

export const $taskQueue = atom<TaskQueueItem[]>([]);

export function setModuleProps(props: ModuleProps): void {
  $moduleProps.set(props);
}
