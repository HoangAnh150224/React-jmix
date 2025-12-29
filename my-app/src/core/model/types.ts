export type EntityClass<T = any> = new (...args: any[]) => T;

export type RelationKind = "many-to-one" | "one-to-many" | "many-to-many";
export type PropertyType = "string" | "number" | "boolean" | "date" | "enum" | "json";

export type SoftDeleteMeta = {
  deletedProp?: string;    // default: "deleted"
  deletedAtProp?: string;  // default: "deletedAt"
};

export type EntitySource = {
  adapter: string;         // adapter name registered in DataManager
  resource?: string;       // default: entity meta name
};

export type PropertyMeta = {
  kind: "id" | "property" | "version" | "computed";
  name: string;
  required?: boolean;
  readOnly?: boolean;
  type?: PropertyType;
  enumValues?: string[];
};

export type RelationMeta = {
  kind: RelationKind;
  name: string;
  target: () => EntityClass;

  // many-to-one
  fk?: string;

  // one-to-many
  mappedBy?: string;
  composition?: boolean;

  // many-to-many
  idsProp?: string;
};

export type EntityMeta = {
  name: string;
  ctor: EntityClass;
  source?: EntitySource;

  idProp?: string;
  versionProp?: string;
  softDelete?: SoftDeleteMeta;

  props: Record<string, PropertyMeta>;
  relations: Record<string, RelationMeta>;
};
