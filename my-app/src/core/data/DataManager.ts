import type { EntityClass } from "../model";
import { metadata } from "../model";
import type { FetchPlan } from "../fetchplan";
import type { Id, LoadListOptions, LoadOneOptions, PagedResult, SaveOptions, Filter } from "./types";
import { BatchLoader } from "./batching";
import type { EntityApiAdapter } from "./EntityApiAdapter";

/**
 * DataManager (v2)
 *
 * - Không còn khái niệm DataAdapter / registerSource / RestAdapter
 * - Dev tự đăng ký EntityApiAdapter cho từng Domain Entity
 * - DataManager chỉ lo:
 *   + Gọi đúng EntityApiAdapter (theo EntityClass)
 *   + Áp dụng FetchPlan + metadata để resolve quan hệ (nếu muốn)
 */
export class DataManager {
  private batch = new BatchLoader();
  private entityApis = new Map<string, EntityApiAdapter<any>>();

  /**
   * Đăng ký EntityApiAdapter cho một entity
   */
  registerEntityApi<T extends Record<string, any>>(
    entity: EntityClass<T>,
    adapter: EntityApiAdapter<T>
  ): void {
    const meta = metadata.getEntityMeta(entity);
    this.entityApis.set(meta.name, adapter);
  }

  /**
   * Lấy EntityApiAdapter cho một entity, nếu không có thì throw
   */
  private getEntityApi<T extends Record<string, any>>(entity: EntityClass<T>): EntityApiAdapter<T> {
    const meta = metadata.getEntityMeta(entity);
    const api = this.entityApis.get(meta.name) as EntityApiAdapter<T> | undefined;
    if (!api) {
      throw new Error(`JmixReact DataManager: no EntityApiAdapter registered for entity '${meta.name}'`);
    }
    return api;
  }

  /**
   * Kiểm tra entity đã có EntityApiAdapter chưa
   */
  private hasEntityApi<T extends Record<string, any>>(entity: EntityClass<T>): boolean {
    const meta = metadata.getEntityMeta(entity);
    return this.entityApis.has(meta.name);
  }

  async loadOne<T extends Record<string, any>>(entity: EntityClass<T>, options: LoadOneOptions<T>): Promise<T | null> {
    const api = this.getEntityApi(entity);
    const loaded = await api.loadOne(options);
    if (loaded && options.fetchPlan) await this.resolveRefs(entity, loaded as any, options.fetchPlan);
    return loaded;
  }

  async loadList<T extends Record<string, any>>(entity: EntityClass<T>, options: LoadListOptions<T> = {}): Promise<PagedResult<T>> {
    const api = this.getEntityApi(entity);
    const list = await api.loadList(options);
    if (options.fetchPlan) await Promise.all(list.items.map((it) => this.resolveRefs(entity, it as any, options.fetchPlan!)));
    return list;
  }

  async save<T extends Record<string, any>>(entity: EntityClass<T>, options: SaveOptions<T>): Promise<T> {
    const api = this.getEntityApi(entity);
    const saved = await api.save(options);
    if (options.fetchPlan) await this.resolveRefs(entity, saved as any, options.fetchPlan);
    return saved;
  }

  async remove<T extends Record<string, any>>(entity: EntityClass<T>, options: { id: Id }): Promise<void> {
    const api = this.getEntityApi(entity);
    await api.remove(options);
  }

  async loadByIds<T extends Record<string, any>>(entity: EntityClass<T>, ids: Id[], fetchPlan?: FetchPlan): Promise<T[]> {
    const api = this.getEntityApi(entity);

    if (api.batchLoadByIds) {
      const list = await api.batchLoadByIds(ids, { fetchPlan });
      if (fetchPlan) await Promise.all(list.map((it) => this.resolveRefs(entity, it as any, fetchPlan)));
      return list;
    }

    const out: T[] = [];
    for (const id of ids) {
      const one = await api.loadOne({ id, fetchPlan });
      if (one) out.push(one);
    }
    return out;
  }

  /**
   * Resolve quan hệ dựa trên FetchPlan + metadata
   * Vẫn dùng metadata cho mô hình quan hệ, nhưng không phụ thuộc vào RestAdapter
   */
  private async resolveRefs<T extends Record<string, any>>(entity: EntityClass<T>, item: any, fp: FetchPlan): Promise<void> {
    const meta = metadata.getEntityMeta(entity);
    const refs = (fp as any).refs ?? {};
    const idProp = meta.idProp ?? "id";
    const ownerId = String(item?.[idProp] ?? "");

    await Promise.all(Object.entries(meta.relations).map(async ([prop, rel]) => {
      const subFp = refs[prop];
      if (!subFp) return;

      const targetCtor = rel.target();
      const targetMeta = metadata.getEntityMeta(targetCtor);
      const targetApi = this.getEntityApi(targetCtor as any);

      if (rel.kind === "many-to-one") {
        const fk = rel.fk ?? `${prop}Id`;
        const fkVal = item?.[fk] ?? null;
        if (!fkVal) { item[prop] = null; return; }

        const loaded = await this.batch.loadById(targetApi as EntityApiAdapter<any>, targetMeta.name, String(fkVal), subFp);
        if (loaded && subFp) await this.resolveRefs(targetCtor as any, loaded as any, subFp);
        item[prop] = loaded;
        return;
      }

      if (rel.kind === "one-to-many") {
        if (Array.isArray(item[prop])) {
          if (subFp) await Promise.all(item[prop].map((child: any) => this.resolveRefs(targetCtor as any, child, subFp)));
          return;
        }
        const mappedBy = rel.mappedBy!;

        const list = await targetApi.loadList({
          filter: { eq: { [mappedBy]: ownerId } } as Filter,
          fetchPlan: subFp
        });
        if (subFp) await Promise.all(list.items.map((child) => this.resolveRefs(targetCtor as any, child as any, subFp)));
        item[prop] = list.items;
        return;
      }

      if (rel.kind === "many-to-many") {
        const idsProp = rel.idsProp!;
        const ids: string[] = Array.isArray(item?.[idsProp]) ? item[idsProp] : [];
        if (!ids.length) { item[prop] = []; return; }
        const loaded = await this.loadByIds(targetCtor as any, ids.map(String), subFp);
        const map = new Map((loaded as any[]).map((x: any) => [String(x.id), x]));
        item[prop] = ids.map((id) => map.get(String(id))).filter(Boolean);
        return;
      }
    }));
  }
}
