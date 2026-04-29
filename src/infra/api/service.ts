// datasnap.adapter.ts
import type { ApiAdapter } from "../interface";
import type { ApiCallOptions } from "../api/types";
import { apiClient } from "./client";
// import { removeUnderlineKeys } from '@/utils';

function buildEndpoint(controller: string, method: string) {
  const sanitizedController = controller.replace(/^\/+|\/+$/g, "");
  const sanitizedMethod = method.replace(/^\/+|\/+$/g, "");

  return sanitizedMethod
    ? `/${sanitizedController}/${sanitizedMethod}`
    : `/${sanitizedController}/`;
}

export class DataSnapAdapter implements ApiAdapter {
  get<T>(controller: string, method: string, params?: unknown): Promise<T> {
    return this.call<T>({ controller, method, params, verb: "GET" });
  }

  post<T>(controller: string, method: string, body: unknown): Promise<T> {
    return this.call<T>({ controller, method, body, verb: "POST" });
  }

  put<T>(controller: string, method: string, body: unknown, id: number): Promise<T> {
    return this.call<T>({ controller, method, body, verb: "PUT", params: id });
  }

  delete<T>(controller: string, method: string, params?: unknown): Promise<T> {
    return this.call<T>({ controller, method, params, verb: "DELETE" });
  }

  async call<T>(options: ApiCallOptions): Promise<T> {
    let method = options.method; 
    if (options.method === 'GetById') {
      method = "";
    }
    const url = buildEndpoint(options.controller, method ?? "");
    //const body = removeUnderlineKeys(options.body as object);
    const body = options.body as object;
    try {
      let response;
      switch (options?.verb) {
        case "POST":
          response = await apiClient.post(url, body);
          break;
        case "PUT":
          response = await apiClient.put(`${url}${options.params}`, body);
          break;
        case "DELETE":
          response = await apiClient.delete(`${url}${options.params}`);
          break;
        default:
          if (options.method === 'GetById') {
            response = await apiClient.get(`${url}${options.params}`);
            break;
          }
          response = await apiClient.get(url, {
            params: options.params
          });
          break;
      }

      return response.data as T;
    } catch (error: unknown) {
      console.error(
        `[DataSnap] ${options.controller}.${options.method} - Error:`,
        error,
      );

      throw error;
    }
  }
}

