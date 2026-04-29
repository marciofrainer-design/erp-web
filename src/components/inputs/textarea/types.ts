import type { InputProps } from "../types";
export type InputTextAreaBaseProps = Omit<InputProps, "value" | "onChange"> & {
    value?: string;
    onChange?: (value: string) => void;
};