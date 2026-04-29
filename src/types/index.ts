import type { ReactNode } from "react";

export const FieldType = {
  STRING : "string",
  NUMBER: "number",
  BOOLEAN: "boolean",
  DATE: "date"
} as const;

export type FieldType = typeof FieldType[keyof typeof FieldType]

export const RegisterType = {
  CREATE: "create",
  UPDATE: "update"
} as const;

export type RegisterType = typeof RegisterType[keyof typeof RegisterType]

export type ColumnCheckboxConfig<T extends object> = {
  checkedValue: T[keyof T]
  uncheckedValue: T[keyof T]
  onChange?: (row: T, value: T[keyof T], rowIndex: number) => void
  isChecked?: (value: T[keyof T], row: T, rowIndex: number) => boolean
  ariaLabel?: string | ((row: T, rowIndex: number) => string)
  disabled?: boolean | ((row: T, rowIndex: number) => boolean)
}

export type Column<T extends object> = {
  label: string
  field: keyof T
  width?: string
  type?: FieldType
  useDetails?: boolean
  cellRenderer?: (row: T, rowIndex: number) => ReactNode
  checkbox?: ColumnCheckboxConfig<T>
}

export type EntityBase = Record<string, unknown>;

export type CrudMode = "table" | "view" | "new" | "clone";

export type DomainCrudPageProps = {
  onModeChange?: (mode: CrudMode) => void;
}
