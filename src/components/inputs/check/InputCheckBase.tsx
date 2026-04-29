import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import type { InputCheckBaseProps } from "./types";

const InputCheckBase = ({
  label,
  value,
  width,
  onChange,
}: InputCheckBaseProps) => {
  return (
    <FieldGroup className={`w-full ${width}`}>
      <div className="h-2" />
      <Field orientation="horizontal"
        className="m-1 w-full items-center gap-3 rounded-lg px-3 py-2"
        style={{
          borderColor: "var(--color-input-border)",
          backgroundColor: "var(--color-input-bg)"
        }}>
        <Checkbox
          className="size-6 border-2 cursor-pointer"
          checked={value === 1 || value === true}
          onCheckedChange={(checked) => onChange?.(checked === true ? 1 : 0)}
          style={{
            borderColor: "var(--color-input-border)",
          }}
        />
        <FieldLabel className="m-0 text-sm font-medium">{label}</FieldLabel>
      </Field>
    </FieldGroup>
  );
};

export { InputCheckBase };
