import { Label } from "@components/ui/label";
import type { InputProps } from "../types";
import InputBase from "@components/inputs/InputBase";
import { InputGroupBase } from "../group/InputGroupBase";

const InputStringBase = ({
  label,
  value,
  width,
  Icon,
  onClickIcon,
  isPassword = false,
  ...props
}: InputProps) => {
  return (
    <InputGroupBase width={width} error={props.error}>
      <Label className="pl-5 w-full text-sm font-semibold text-on-surface-variant mb-2 border-none">
        {label}
      </Label>
      <InputBase
        {...props}
        value={value}
        Icon={Icon}
        onClickIcon={onClickIcon}
        type={isPassword ? "password" : "text"}
      />
    </InputGroupBase>
  );
};

export { InputStringBase };
