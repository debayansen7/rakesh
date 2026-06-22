import { useState } from 'react';
import type { ModuleProps } from '@platform/module-contracts';

interface BusinessProfileFormProps {
  moduleProps: ModuleProps;
}

export function BusinessProfileForm({ moduleProps }: BusinessProfileFormProps) {
  const [businessName, setBusinessName] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <form
      className="set-max-w-sm set-space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
      }}
    >
      <label className="set-block set-text-sm set-font-medium">
        Business name
        <input
          className="set-mt-1 set-w-full set-rounded set-border set-border-slate-300 set-px-2 set-py-1 set-text-sm"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          disabled={moduleProps.role === 'readonly'}
        />
      </label>
      <button
        type="submit"
        className="set-rounded set-bg-brand-600 set-px-3 set-py-1.5 set-text-sm set-font-medium set-text-white disabled:set-opacity-50"
        disabled={moduleProps.role === 'readonly'}
      >
        Save
      </button>
      {saved && <p className="set-text-xs set-text-green-600">Saved.</p>}
    </form>
  );
}
