import type { LucideIcon } from "lucide-react";
import type React from "react";

export type SelectBaseProps = {
  label: string;
  Icon?: LucideIcon;
  error?: string;
  className?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  children?: React.ReactNode;
};

export interface SelectEnumProps<T extends number> {
  label: string;
  Icon?: LucideIcon;
  value: T | null;
  onChange: (value: T | null) => void;
  options: { value: T; label: string }[];
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  error?: string;
}