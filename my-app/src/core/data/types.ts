import type { EntityClass, EntitySource } from "../model";
import type { FetchPlan } from "../fetchplan";

export type Id = string;

export type Filter =
  | { eq: Record<string, any> }
  | { in: Record<string, any[]> }
  | { contains: Record<string, string> }
  | { gt: Record<string, any> }
  | { lt: Record<string, any> }
  | { and: Filter[] }
  | { or: Filter[] };

export type Sort = { by: string; dir?: "asc" | "desc" };

export type LoadOneOptions<T> = { id: Id; fetchPlan?: FetchPlan };

export type LoadListOptions<T> = {
  filter?: Filter;
  sort?: Sort[];
  page?: number;
  size?: number;
  fetchPlan?: FetchPlan;
};

export type SaveOptions<T> = { entity: T; fetchPlan?: FetchPlan };

export type PagedResult<T> = { items: T[]; total: number; page: number; size: number };

export type AdapterCapabilities = { batchLoadByIds?: boolean };

export interface DataAdapter {
  name: string;
  capabilities?: AdapterCapabilities;
  loadOne<T>(entity: EntityClass<T>, options: LoadOneOptions<T>): Promise<T | null>;
  loadList<T>(entity: EntityClass<T>, options: LoadListOptions<T>): Promise<PagedResult<T>>;
  save<T>(entity: EntityClass<T>, options: SaveOptions<T>): Promise<T>;
  remove<T>(entity: EntityClass<T>, options: { id: Id }): Promise<void>;
  batchLoadByIds?<T>(entity: EntityClass<T>, ids: Id[], options: { fetchPlan?: FetchPlan }): Promise<T[]>;
  invoke?(service: string, payload: any): Promise<any>;
}

export { EntitySource };
