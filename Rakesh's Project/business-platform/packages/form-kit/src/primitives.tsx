import type { ReactNode } from 'react';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="ct-p-4">
      <h2 className="ct-mb-3 ct-text-sm ct-font-semibold ct-text-slate-900">{title}</h2>
      <div className="ct-space-y-3">{children}</div>
    </div>
  );
}

export function FieldRow({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="ct-grid ct-grid-cols-[160px_1fr] ct-items-start ct-gap-3">
      <label className="ct-pt-2 ct-text-sm ct-text-slate-600">{label}</label>
      <div>
        {children}
        {error && <p className="ct-mt-1 ct-text-xs ct-text-red-600">{error}</p>}
      </div>
    </div>
  );
}

export function TextInput({
  value,
  onChange,
  className = '',
  type = 'text',
  placeholder,
  invalid,
}: {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  type?: string;
  placeholder?: string | undefined;
  invalid?: boolean | undefined;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`ct-h-9 ct-w-full ct-rounded ct-border ct-px-2 ct-text-sm focus:ct-outline-none focus:ct-ring-1 ${
        invalid
          ? 'ct-border-red-400 focus:ct-border-red-500 focus:ct-ring-red-500'
          : 'ct-border-slate-300 focus:ct-border-brand-500 focus:ct-ring-brand-500'
      } ${className}`}
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  invalid,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string | undefined;
  invalid?: boolean | undefined;
}) {
  return (
    <textarea
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      className={`ct-w-full ct-rounded ct-border ct-px-2 ct-py-1.5 ct-text-sm focus:ct-outline-none focus:ct-ring-1 ${
        invalid
          ? 'ct-border-red-400 focus:ct-border-red-500 focus:ct-ring-red-500'
          : 'ct-border-slate-300 focus:ct-border-brand-500 focus:ct-ring-brand-500'
      }`}
    />
  );
}

export function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      className="ct-h-9 ct-w-full ct-rounded ct-border ct-border-slate-300 ct-px-2 ct-text-sm focus:ct-border-brand-500 focus:ct-outline-none focus:ct-ring-1 focus:ct-ring-brand-500"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <label className="ct-flex ct-items-start ct-gap-2 ct-text-sm ct-text-slate-600">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="ct-mt-0.5 ct-h-4 ct-w-4 ct-rounded ct-border-slate-300 ct-text-brand-600 focus:ct-ring-brand-500"
      />
      <span>{label}</span>
    </label>
  );
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="ct-inline-flex ct-rounded ct-border ct-border-slate-300 ct-bg-white ct-p-0.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`ct-rounded ct-px-3 ct-py-1 ct-text-sm ct-font-medium ct-transition-colors ${
            value === option.value ? 'ct-bg-brand-600 ct-text-white' : 'ct-text-slate-600 hover:ct-bg-slate-50'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
