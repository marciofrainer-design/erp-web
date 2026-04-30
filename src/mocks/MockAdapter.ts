import type { ApiAdapter } from "@/infra/interface";
import type { ApiCallOptions } from "@/infra/api/types";
import type { PaginatedResponse, PaginationQueryParams } from "@/infra/interface/types";

type MockHandler = (params?: unknown, body?: unknown) => unknown;
type MockVerbRoute = {
  [verb: string]: MockHandler;
};

type MockRoute = {
  [controller: string]: {
    [method: string]: MockHandler | MockVerbRoute;
  };
};

function paginate<T>(items: T[], params?: unknown): PaginatedResponse<T> {
  const { page = 1, limit = 10 } = (params as PaginationQueryParams) ?? {};
  const count = items.length;
  const totalPages = Math.ceil(count / limit);
  const start = (page - 1) * limit;
  const data = items.slice(start, start + limit);

  return { data, page, totalPages, limit, count };
}

export class MockAdapter implements ApiAdapter {
  private routes: MockRoute;

  constructor(routes: MockRoute) {
    this.routes = routes;
  }

  private resolveHandler<T>(
    controller: string,
    method: string,
    params?: unknown,
    body?: unknown,
    verb: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "INSERT" = "GET",
  ): Promise<T> {
    const controllerRoutes = this.routes[controller];
    let route = controllerRoutes?.[method];

    // RepositoryBase uses empty method for list requests; prefer GetAll for GET.
    if (method === "" && verb === "GET") {
      route = controllerRoutes?.GetAll ?? route;
    }

    const handler =
      typeof route === "function"
        ? route
        : route && typeof route === "object"
          ? route[verb]
          : undefined;

    if (!handler) {
      console.warn(`[MockAdapter] No handler for ${controller}/${method}`);
      return Promise.resolve(undefined as T);
    }

    return new Promise((resolve) =>
      setTimeout(() => resolve(handler(params, body) as T), 200),
    );
  }

  call<T>(options: ApiCallOptions): Promise<T> {
    return this.resolveHandler<T>(
      options.controller,
      options.method ?? "",
      options.params,
      options.body,
      options.verb ?? "GET",
    );
  }

  get<T>(controller: string, method: string, params?: unknown): Promise<T> {
    return this.resolveHandler<T>(controller, method, params, undefined, "GET");
  }

  post<T>(controller: string, method: string, body?: unknown): Promise<T> {
    return this.resolveHandler<T>(controller, method, undefined, body, "POST");
  }

  put<T>(controller: string, method: string, body?: unknown, id?: number): Promise<T> {
    void id;
    return this.resolveHandler<T>(controller, method, undefined, body, "PUT");
  }

  delete<T>(controller: string, method: string, params?: unknown): Promise<T> {
    return this.resolveHandler<T>(controller, method, params, undefined, "DELETE");
  }
}

export { paginate };
export type { MockRoute, MockHandler, MockVerbRoute };
