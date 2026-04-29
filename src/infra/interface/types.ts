import type { ApiAdapter } from ".";

export type PaginationQueryParams = {
  page: number;
  limit: number;
  q?: string;
  searchFields?: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  page: number;
  totalPages: number;
  limit: number;
  count: number;
};

export type Repository<
  TList,
  TDetail = TList,
  TCreate = TDetail,
  TUpdate = TDetail,
> = {
  getAll: (params: PaginationQueryParams) => Promise<PaginatedResponse<TList>>;
  getById: (id: number) => Promise<TDetail>;
  save: (data: TCreate) => Promise<void>;
  update: (data: TUpdate, id: number) => Promise<void>;
  delete: (id: number) => Promise<void>;
  getPrimaryKeyName(): string;
}

export type DependenciesFactory<
  TList,
  TDetail = TList,
  TCreate = TDetail,
  TUpdate = TDetail,
> = {
  getAdapter: () => ApiAdapter;
  getRepository: () => Repository<TList, TDetail, TCreate, TUpdate>;
}
