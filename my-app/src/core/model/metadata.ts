import type { EntityClass, EntityMeta } from "./types";

const byCtor = new WeakMap<Function, EntityMeta>();
const byName = new Map<string, EntityMeta>();

function ensureMeta(ctor: EntityClass<any>): EntityMeta {
  let meta = byCtor.get(ctor);
  if (!meta) {
    meta = { name: ctor.name, ctor, props: {}, relations: {} };
    byCtor.set(ctor, meta);
    byName.set(meta.name, meta);
  }
  return meta;
}

function reindex(meta: EntityMeta) {
  byCtor.set(meta.ctor, meta);
  // remove old name entries for same ctor
  for (const [k, v] of Array.from(byName.entries())) {
    if (v.ctor === meta.ctor && k !== meta.name) byName.delete(k);
  }
  byName.set(meta.name, meta);
}

export const metadata = {
  ensureMeta,
  reindex,
  getEntityMeta<T>(ctor: EntityClass<T>): EntityMeta {
    const meta = byCtor.get(ctor);
    if (!meta) throw new Error(`JmixReact metadata: entity not registered for ctor ${ctor?.name}`);
    return meta;
  },
  tryGetEntityMeta<T>(ctor: EntityClass<T>): EntityMeta | undefined {
    return byCtor.get(ctor);
  },
  getEntityMetaByName(name: string): EntityMeta {
    const meta = byName.get(name);
    if (!meta) throw new Error(`JmixReact metadata: entity not registered for name '${name}'`);
    return meta;
  },
  listEntities(): EntityMeta[] {
    return Array.from(byName.values());
  }
};
