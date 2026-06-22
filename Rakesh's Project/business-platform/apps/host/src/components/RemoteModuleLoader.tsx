import { useEffect, useRef } from 'react';
import type { ModuleProps, RemoteModuleExport, RemoteName } from '@platform/module-contracts';

interface RemoteModuleLoaderProps {
  remoteName: RemoteName;
  exposedModule: string;
  moduleProps: ModuleProps;
}

export default function RemoteModuleLoader({
  remoteName,
  exposedModule,
  moduleProps,
}: RemoteModuleLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    let mod: RemoteModuleExport | undefined;
    let cancelled = false;

    (async () => {
      // Resolved at runtime by the federation host config's `remotes` map.
      const imported = (await import(/* @vite-ignore */ `${remoteName}${exposedModule}`)) as RemoteModuleExport;
      if (cancelled || !el) return;
      mod = imported;
      mod.mount(el, moduleProps);
    })();

    return () => {
      cancelled = true;
      if (mod && el) mod.unmount(el);
    };
  }, [remoteName, exposedModule, moduleProps]);

  return <div ref={containerRef} data-remote={remoteName} />;
}
