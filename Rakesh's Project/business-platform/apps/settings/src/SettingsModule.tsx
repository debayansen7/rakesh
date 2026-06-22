import { StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { ModuleProps, RemoteModuleExport } from '@platform/module-contracts';
import './index.css';
import { BusinessProfileForm } from './forms/BusinessProfileForm';

const roots = new WeakMap<HTMLElement, Root>();

const SettingsModule: RemoteModuleExport = {
  mount(el, props: ModuleProps) {
    const root = createRoot(el);
    roots.set(el, root);
    root.render(
      <StrictMode>
        <div className="set-space-y-4">
          <h2 className="set-text-lg set-font-semibold">Business Profile &amp; Settings</h2>
          <BusinessProfileForm moduleProps={props} />
        </div>
      </StrictMode>,
    );
  },
  unmount(el) {
    roots.get(el)?.unmount();
    roots.delete(el);
  },
};

export default SettingsModule;
