import type { FetchPlan } from "../fetchplan";
import { nodeKey } from "../fetchplan";
import type { Id } from "./types";
import type { EntityApiAdapter } from "./EntityApiAdapter";

type Key = string;

function makeKey(adapterName: string, entityName: string, fp?: FetchPlan): Key {
  return `${adapterName}::${entityName}::${fp ? nodeKey(fp) : "no-fp"}`;
}

type Pending = {
  ids: Set<Id>;
  resolvers: Map<Id, Array<(v: any) => void>>;
  rejecters: Map<Id, Array<(e: any) => void>>;
  flushScheduled: boolean;
};

/**
 * BatchLoader cho EntityApiAdapter
 *
 * Gộp nhiều loadById (many-to-one) thành một batchLoadByIds nếu adapter hỗ trợ
 */
export class BatchLoader {
  private pendingByKey = new Map<Key, Pending>();

  async loadById<T>(
    entityApi: EntityApiAdapter<T>,
    entityName: string,
    id: Id,
    fetchPlan?: FetchPlan
  ): Promise<T | null> {
    if (!entityApi.batchLoadByIds) {
      return entityApi.loadOne({ id, fetchPlan });
    }

    const key = makeKey(`entity-api-${entityName}`, entityName, fetchPlan);
    const pending = this.pendingByKey.get(key) ?? {
      ids: new Set<Id>(),
      resolvers: new Map(),
      rejecters: new Map(),
      flushScheduled: false
    };
    this.pendingByKey.set(key, pending);
    pending.ids.add(id);

    const p = new Promise<T | null>((resolve, reject) => {
      (pending.resolvers.get(id) ?? pending.resolvers.set(id, []).get(id)!).push(resolve);
      (pending.rejecters.get(id) ?? pending.rejecters.set(id, []).get(id)!).push(reject);
    });

    if (!pending.flushScheduled) {
      pending.flushScheduled = true;
      queueMicrotask(() => this.flush(key, entityApi, fetchPlan).catch(() => {}));
    }
    return p;
  }

  private async flush<T>(key: Key, entityApi: EntityApiAdapter<T>, fetchPlan?: FetchPlan) {
    const pending = this.pendingByKey.get(key);
    if (!pending) return;
    this.pendingByKey.delete(key);

    const ids = Array.from(pending.ids);
    try {
      const res = await entityApi.batchLoadByIds!(ids, { fetchPlan });
      const map = new Map(res.map((x: any) => [String((x as any).id), x]));
      for (const id of ids) (pending.resolvers.get(id) ?? []).forEach((fn) => fn(map.get(String(id)) ?? null));
    } catch (e) {
      for (const id of ids) (pending.rejecters.get(id) ?? []).forEach((fn) => fn(e));
    }
  }
}
