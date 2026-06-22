import type { ReactElement } from 'react';

export interface FieldOption {
  value: string;
  label: string;
}

export interface ValidationRules {
  required?: boolean;
  pattern?: string;
  patternMessage?: string;
  minLength?: number;
  maxLength?: number;
}

interface FieldBase {
  /** Key under which the field's value is stored in the values object. */
  name: string;
  label: string;
  placeholder?: string | undefined;
  validation?: ValidationRules | undefined;
  /** Render this field's row only when the predicate over current values is true. */
  visibleWhen?: ((values: FormValues) => boolean) | undefined;
}

export type TextFieldType = 'text' | 'email' | 'textarea';

export interface TextField extends FieldBase {
  type: TextFieldType;
}

export interface SelectField extends FieldBase {
  type: 'select';
  options: FieldOption[];
}

export interface SegmentedField extends FieldBase {
  type: 'segmented';
  options: FieldOption[];
}

export interface CheckboxField extends FieldBase {
  type: 'checkbox';
  checkboxLabel: string;
}

export interface CustomFieldsField extends FieldBase {
  type: 'custom-fields';
  addButtonLabel?: string | undefined;
}

/**
 * Escape hatch for module-specific field types. `type` stays the fixed
 * literal 'custom' so it doesn't collide with the other members during
 * discriminated-union narrowing; `customType` is the actual lookup key
 * into the `customRenderers` map passed to FormGenerator.
 */
export interface CustomRenderedField extends FieldBase {
  type: 'custom';
  customType: string;
  [key: string]: unknown;
}

export type Field =
  | TextField
  | SelectField
  | SegmentedField
  | CheckboxField
  | CustomFieldsField
  | CustomRenderedField;

export interface FormSection {
  title: string;
  fields: Field[];
}

export interface FormSchema {
  title: string;
  sections: FormSection[];
  submitLabel?: string;
  cancelLabel?: string;
}

export type FormValues = Record<string, unknown>;

export type FormErrors = Record<string, string>;

export interface CustomFieldEntry {
  id: string;
  label: string;
  value: string;
}

export interface FieldRendererProps<F extends Field = Field> {
  field: F;
  value: unknown;
  error?: string | undefined;
  onChange: (value: unknown) => void;
}

export type FieldRenderer = (props: FieldRendererProps) => ReactElement;
