import { metadata } from "./metadata";
import type { EntityClass, EntitySource, PropertyMeta, PropertyType, RelationMeta, SoftDeleteMeta } from "./types";

export function Entity(opts: { name: string; source?: EntitySource; softDelete?: SoftDeleteMeta }) {
  return function <T extends EntityClass>(ctor: T) {
    const meta = metadata.ensureMeta(ctor);
    meta.name = opts.name;
    meta.source = opts.source ?? meta.source;
    meta.softDelete = opts.softDelete ?? meta.softDelete;
    metadata.reindex(meta);
  };
}

export function Id() {
  return function (target: any, propertyKey: string) {
    const ctor = (target?.constructor || target) as EntityClass;
    const meta = metadata.ensureMeta(ctor);
    meta.idProp = propertyKey;
    meta.props[propertyKey] = { kind: "id", name: propertyKey, required: true };
    metadata.reindex(meta);
  };
}

export function Version() {
  return function (target: any, propertyKey: string) {
    const ctor = (target?.constructor || target) as EntityClass;
    const meta = metadata.ensureMeta(ctor);
    meta.versionProp = propertyKey;
    meta.props[propertyKey] = { kind: "version", name: propertyKey };
    metadata.reindex(meta);
  };
}

export function Property(opts?: { name?: string; required?: boolean; readOnly?: boolean; type?: PropertyType; enumValues?: string[] }) {
  return function (target: any, propertyKey: string) {
    const ctor = (target?.constructor || target) as EntityClass;
    const meta = metadata.ensureMeta(ctor);
    const pm: PropertyMeta = {
      kind: "property",
      name: opts?.name ?? propertyKey,
      required: opts?.required,
      readOnly: opts?.readOnly,
      type: opts?.type,
      enumValues: opts?.enumValues
    };
    meta.props[propertyKey] = pm;
    metadata.reindex(meta);
  };
}

export function ManyToOne(opts: { target: () => EntityClass; fk: string }) {
  return function (target: any, propertyKey: string) {
    const ctor = (target?.constructor || target) as EntityClass;
    const meta = metadata.ensureMeta(ctor);
    const rm: RelationMeta = { kind: "many-to-one", name: propertyKey, target: opts.target, fk: opts.fk };
    meta.relations[propertyKey] = rm;
    metadata.reindex(meta);
  };
}

export function OneToMany(opts: { target: () => EntityClass; mappedBy: string; composition?: boolean }) {
  return function (target: any, propertyKey: string) {
    const ctor = (target?.constructor || target) as EntityClass;
    const meta = metadata.ensureMeta(ctor);
    const rm: RelationMeta = { kind: "one-to-many", name: propertyKey, target: opts.target, mappedBy: opts.mappedBy, composition: opts.composition };
    meta.relations[propertyKey] = rm;
    metadata.reindex(meta);
  };
}

export function ManyToMany(opts: { target: () => EntityClass; idsProp: string }) {
  return function (target: any, propertyKey: string) {
    const ctor = (target?.constructor || target) as EntityClass;
    const meta = metadata.ensureMeta(ctor);
    const rm: RelationMeta = { kind: "many-to-many", name: propertyKey, target: opts.target, idsProp: opts.idsProp };
    meta.relations[propertyKey] = rm;
    metadata.reindex(meta);
  };
}

/** Class decorator */
export function SoftDelete(opts?: SoftDeleteMeta) {
  return function (ctor: EntityClass) {
    const meta = metadata.ensureMeta(ctor);
    meta.softDelete = opts ?? meta.softDelete ?? { deletedProp: "deleted", deletedAtProp: "deletedAt" };
    metadata.reindex(meta);
  };
}
