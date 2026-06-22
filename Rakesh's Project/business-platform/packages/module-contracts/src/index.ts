export type UserRole = 'owner' | 'admin' | 'manager' | 'staff' | 'readonly';

export type ViewContext = 'admin' | 'business';

export interface AuthToken {
  /** Short-lived JWT issued by the host's auth session, passed to remotes for API calls */
  readonly accessToken: string;
  readonly expiresAt: number;
}

export interface ModuleProps {
  readonly businessId: string;
  readonly userId: string;
  readonly role: UserRole;
  readonly auth: AuthToken;
  /** Tells the remote which host layout it has been mounted into */
  readonly viewContext: ViewContext;
}

export interface RemoteModuleExport {
  mount: (el: HTMLElement, props: ModuleProps) => void;
  unmount: (el: HTMLElement) => void;
}

export type RemoteName = 'contact' | 'inventory' | 'ops' | 'settings';
