import { StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { ModuleProps, RemoteModuleExport } from '@platform/module-contracts';
import './index.css';
import 'anexui/styles';
import { ContactApp } from './contact/ContactApp';

const roots = new WeakMap<HTMLElement, Root>();

const ContactModule: RemoteModuleExport = {
  mount(el, props: ModuleProps) {
    const root = createRoot(el);
    roots.set(el, root);
    root.render(
      <StrictMode>
        <ContactApp moduleProps={props} />
      </StrictMode>,
    );
  },
  unmount(el) {
    roots.get(el)?.unmount();
    roots.delete(el);
  },
};

export default ContactModule;
