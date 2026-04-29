import type { Column } from '@/types';
export type UseFetchAllResult<T> = {
  data: T[];
  loading: boolean;
  error: string | null;
};

export type TranslatableColumn<T extends object> = Omit<Column<T>, "label"> & {
  labelKey: string;
};