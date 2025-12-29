import type { LoadListOptions, LoadOneOptions, PagedResult, SaveOptions, Id } from "./types";

/**
 * EntityApiAdapter - Interface cho API adapter cụ thể theo từng entity
 * Cho phép dev tự implement API logic riêng cho mỗi domain entity
 */
export interface EntityApiAdapter<T extends Record<string, any>> {
  /**
   * Load một entity instance theo ID
   */
  loadOne(options: LoadOneOptions<T>): Promise<T | null>;

  /**
   * Load danh sách entities với filter, sort, pagination
   */
  loadList(options: LoadListOptions<T>): Promise<PagedResult<T>>;

  /**
   * Save (create or update) một entity
   */
  save(options: SaveOptions<T>): Promise<T>;

  /**
   * Remove một entity theo ID
   */
  remove(options: { id: Id }): Promise<void>;

  /**
   * Batch load nhiều entities theo IDs (optional)
   */
  batchLoadByIds?(ids: Id[], options?: any): Promise<T[]>;
}
