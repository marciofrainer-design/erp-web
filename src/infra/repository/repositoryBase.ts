import type { ApiAdapter } from "../interface";
import type {
  PaginatedResponse,
  PaginationQueryParams,
  Repository,
} from "../interface/types";
import { removeKey } from '@/utils';

export class RepositoryBase<
  TList,
  TDetail = TList,
  TCreate = TDetail,
  TUpdate = TDetail,
> implements Repository<TList, TDetail, TCreate, TUpdate> {
  protected api: ApiAdapter;
  protected controller: string;
  protected primaryKeyName: string;

  constructor(
    api: ApiAdapter,
    controller: string,
    primaryKeyName: string
  ) {
    this.api = api;
    this.controller = controller;
    this.primaryKeyName = primaryKeyName;
  }

  getPrimaryKeyName(): string {
    return this.primaryKeyName;
  }

  getAll(params: PaginationQueryParams): Promise<PaginatedResponse<TList>> {
    return this.api.get<PaginatedResponse<TList>>(this.controller, '', params);
  }

  getById(id: number): Promise<TDetail> {
    return this.api.get<TDetail>(this.controller, 'GetById', { id });
  }

  save(data: TCreate): Promise<void> {
    const newData = removeKey(data, this.primaryKeyName as keyof TCreate);
    return this.api.post<void>(this.controller, '', newData);
  }

  update(data: TUpdate, id: number): Promise<void> {
    const newData = removeKey(data, this.primaryKeyName as keyof TUpdate);
    return this.api.put<void>(this.controller, '', newData, id);
  }

  delete(id: number): Promise<void> {
    return this.api.delete<void>(this.controller, '', id);
  }
}