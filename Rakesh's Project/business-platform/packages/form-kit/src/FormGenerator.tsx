import { useState, type FormEvent } from 'react';
import type { CustomFieldEntry, Field, FieldRenderer, FormErrors, FormSchema, FormValues } from './types';
import { Checkbox, FieldRow, Section, SegmentedControl, Select, TextArea, TextInput } from './primitives';
import { validateForm } from './validate';

export interface FormGeneratorProps {
  schema: FormSchema;
  initialValues?: FormValues;
  onSubmit: (values: FormValues) => void;
  onCancel?: () => void;
  /** Renderers for field `type`s not built into form-kit (e.g. a module-specific picker). */
  customRenderers?: Record<string, FieldRenderer>;
}

function defaultValueFor(field: Field): unknown {
  switch (field.type) {
    case 'checkbox':
      return false;
    case 'custom-fields':
      return [] as CustomFieldEntry[];
    case 'segmented':
    case 'select':
      return field.options[0]?.value ?? '';
    default:
      return '';
  }
}

function buildInitialValues(schema: FormSchema, overrides?: FormValues): FormValues {
  const values: FormValues = {};
  for (const section of schema.sections) {
    for (const field of section.fields) {
      values[field.name] = defaultValueFor(field);
    }
  }
  return { ...values, ...overrides };
}

export function FormGenerator({ schema, initialValues, onSubmit, onCancel, customRenderers }: FormGeneratorProps) {
  const [values, setValues] = useState<FormValues>(() => buildInitialValues(schema, initialValues));
  const [errors, setErrors] = useState<FormErrors>({});

  const allFields = schema.sections.flatMap((section) => section.fields);

  function update(name: string, value: unknown) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateForm(allFields, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onSubmit(values);
    }
  }

  function renderField(field: Field) {
    if (field.visibleWhen && !field.visibleWhen(values)) return null;

    const value = values[field.name];
    const error = errors[field.name];

    if (field.type === 'text' || field.type === 'email') {
      return (
        <FieldRow key={field.name} label={field.label} error={error}>
          <TextInput
            type={field.type}
            value={(value as string) ?? ''}
            placeholder={field.placeholder}
            invalid={Boolean(error)}
            onChange={(v) => update(field.name, v)}
          />
        </FieldRow>
      );
    }

    if (field.type === 'textarea') {
      return (
        <FieldRow key={field.name} label={field.label} error={error}>
          <TextArea
            value={(value as string) ?? ''}
            placeholder={field.placeholder}
            invalid={Boolean(error)}
            onChange={(v) => update(field.name, v)}
          />
        </FieldRow>
      );
    }

    if (field.type === 'select') {
      return (
        <FieldRow key={field.name} label={field.label} error={error}>
          <Select value={(value as string) ?? ''} options={field.options} onChange={(v) => update(field.name, v)} />
        </FieldRow>
      );
    }

    if (field.type === 'segmented') {
      return (
        <FieldRow key={field.name} label={field.label} error={error}>
          <SegmentedControl
            value={(value as string) ?? field.options[0]?.value ?? ''}
            options={field.options}
            onChange={(v) => update(field.name, v)}
          />
        </FieldRow>
      );
    }

    if (field.type === 'checkbox') {
      return (
        <FieldRow key={field.name} label={field.label} error={error}>
          <Checkbox checked={Boolean(value)} label={field.checkboxLabel} onChange={(v) => update(field.name, v)} />
        </FieldRow>
      );
    }

    if (field.type === 'custom-fields') {
      const entries = (value as CustomFieldEntry[]) ?? [];
      return (
        <div key={field.name}>
          <div className="ct-flex ct-items-center ct-justify-end">
            <button
              type="button"
              onClick={() =>
                update(field.name, [...entries, { id: crypto.randomUUID(), label: '', value: '' }])
              }
              className="ct-rounded ct-border ct-border-slate-300 ct-px-3 ct-py-1.5 ct-text-sm ct-font-medium ct-text-slate-700 hover:ct-bg-slate-50"
            >
              {field.addButtonLabel ?? '+ Add custom field'}
            </button>
          </div>
          {entries.length > 0 && (
            <div className="ct-mt-3 ct-space-y-2">
              {entries.map((entry) => (
                <div key={entry.id} className="ct-flex ct-gap-2">
                  <TextInput
                    className="ct-w-1/3"
                    placeholder="Label"
                    value={entry.label}
                    onChange={(v) =>
                      update(
                        field.name,
                        entries.map((e) => (e.id === entry.id ? { ...e, label: v } : e)),
                      )
                    }
                  />
                  <TextInput
                    placeholder="Value"
                    value={entry.value}
                    onChange={(v) =>
                      update(
                        field.name,
                        entries.map((e) => (e.id === entry.id ? { ...e, value: v } : e)),
                      )
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (field.type !== 'custom') return null;

    const customRenderer = customRenderers?.[field.customType];
    if (customRenderer) {
      return (
        <div key={field.name}>
          {customRenderer({ field, value, error, onChange: (v) => update(field.name, v) })}
        </div>
      );
    }

    return (
      <p key={field.name} className="ct-text-xs ct-text-red-600">
        Unknown field type &quot;{field.customType}&quot; for field &quot;{field.name}&quot;.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="ct-max-w-2xl">
      <h1 className="ct-mb-4 ct-text-lg ct-font-semibold ct-text-slate-900">{schema.title}</h1>

      <div className="ct-divide-y ct-divide-slate-100 ct-rounded-lg ct-border ct-border-slate-200 ct-bg-white">
        {schema.sections.map((section) => (
          <Section key={section.title} title={section.title}>
            {section.fields.map(renderField)}
          </Section>
        ))}

        <div className="ct-flex ct-items-center ct-gap-2 ct-p-4">
          <button
            type="submit"
            className="ct-rounded ct-bg-brand-600 ct-px-4 ct-py-2 ct-text-sm ct-font-medium ct-text-white hover:ct-bg-brand-700"
          >
            {schema.submitLabel ?? 'Save'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="ct-rounded ct-border ct-border-slate-300 ct-px-4 ct-py-2 ct-text-sm ct-font-medium ct-text-slate-700 hover:ct-bg-slate-50"
          >
            {schema.cancelLabel ?? 'Cancel'}
          </button>
        </div>
      </div>
    </form>
  );
}
