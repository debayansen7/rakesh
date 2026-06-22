import type { Field, FormValues } from './types';

export function validateField(field: Field, value: unknown): string | undefined {
  const rules = field.validation;
  if (!rules) return undefined;

  const stringValue = typeof value === 'string' ? value : '';

  if (rules.required) {
    const isEmpty = field.type === 'checkbox' ? !value : stringValue.trim().length === 0;
    if (isEmpty) return `${field.label} is required`;
  }

  if (stringValue) {
    if (rules.minLength !== undefined && stringValue.length < rules.minLength) {
      return `${field.label} must be at least ${rules.minLength} characters`;
    }
    if (rules.maxLength !== undefined && stringValue.length > rules.maxLength) {
      return `${field.label} must be at most ${rules.maxLength} characters`;
    }
    if (rules.pattern && !new RegExp(rules.pattern).test(stringValue)) {
      return rules.patternMessage ?? `${field.label} is invalid`;
    }
  }

  return undefined;
}

export function validateForm(
  fields: Field[],
  values: FormValues,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    if (field.visibleWhen && !field.visibleWhen(values)) continue;
    const error = validateField(field, values[field.name]);
    if (error) errors[field.name] = error;
  }
  return errors;
}
