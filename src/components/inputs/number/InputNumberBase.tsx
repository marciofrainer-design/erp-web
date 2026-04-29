import { Label } from "../../ui/label";
import type { InputProps } from "../types";
import { InputGroupBase } from "../group/InputGroupBase";
import InputBase from "@/components/inputs/InputBase";

const InputNumberBase = ({
  label,
  value,
  onChange,
  Icon,
  width,
  ...props
}: InputProps) => {
    return (
    <InputGroupBase width={width} error={props.error}>
      <Label className="pl-5 w-full text-sm font-semibold text-on-surface-variant mb-2 border-none">
        {label}
      </Label>
      <InputBase
        {...props}
        type="number"
        value={value}
        Icon={Icon}
        label={label}
        onChange={onChange}
      />
    </InputGroupBase>
  );
};

export { InputNumberBase };
