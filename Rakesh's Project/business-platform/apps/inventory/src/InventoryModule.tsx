import { StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { ModuleProps, RemoteModuleExport } from '@platform/module-contracts';
import './index.css';
import { InventoryApp } from './InventoryApp';

const roots = new WeakMap<HTMLElement, Root>();

const InventoryModule: RemoteModuleExport = {
  mount(el, props: ModuleProps) {
    const root = createRoot(el);
    roots.set(el, root);
    root.render(
      <StrictMode>
        <InventoryApp moduleProps={props} />
      </StrictMode>,
    );
  },
  unmount(el) {
    roots.get(el)?.unmount();
    roots.delete(el);
  },
};

export default InventoryModule;
