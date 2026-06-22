import { FieldRow, TextInput } from "@platform/form-kit";
import type { FieldRendererProps } from "@platform/form-kit";

function toStringList(value: unknown): string[] {
  const items = Array.isArray(value) ? (value as unknown[]) : [];
  const strings = items.filter((item): item is string => typeof item === "string");
  return strings.length > 0 ? strings : [""];
}

export function createRepeatableTextRenderer(
  inputType: "tel" | "email",
  addButtonLabel: string,
) {
  return function RepeatableTextRenderer({
    field,
    value,
    error,
    onChange,
  }: FieldRendererProps) {
    const items = toStringList(value);

    function updateAt(index: number, next: string) {
      const updated = [...items];
      updated[index] = next;
      onChange(updated);
    }

    function removeAt(index: number) {
      const updated = items.filter((_, i) => i !== index);
      onChange(updated.length > 0 ? updated : [""]);
    }

    return (
      <FieldRow label={field.label} error={error}>
        <div className="ct-space-y-2">
          {items.map((item, index) => (
            <div key={index} className="ct-flex ct-items-center ct-gap-2">
              <TextInput
                type={inputType}
                value={item}
                onChange={(next) => updateAt(index, next)}
              />
              {items.length > 1 && (
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => removeAt(index)}
                  className="ct-text-slate-400 hover:ct-text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => onChange([...items, ""])}
            className="ct-text-sm ct-font-medium ct-text-brand-600 hover:ct-underline"
          >
            {addButtonLabel}
          </button>
        </div>
      </FieldRow>
    );
  };
}

export const PhoneListRenderer = createRepeatableTextRenderer("tel", "+ Add phone number");
export const EmailListRenderer = createRepeatableTextRenderer("email", "+ Add email address");
