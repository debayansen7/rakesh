import { StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { ModuleProps, RemoteModuleExport } from '@platform/module-contracts';
import { setModuleProps } from '@platform/shared-store';
import './index.css';
import { OpsApp } from './OpsApp';

const roots = new WeakMap<HTMLElement, Root>();

const OpsModule: RemoteModuleExport = {
  mount(el, props: ModuleProps) {
    setModuleProps(props);
    const root = createRoot(el);
    roots.set(el, root);
    root.render(
      <StrictMode>
        <OpsApp />
      </StrictMode>,
    );
  },
  unmount(el) {
    roots.get(el)?.unmount();
    roots.delete(el);
  },
};

export default OpsModule;
