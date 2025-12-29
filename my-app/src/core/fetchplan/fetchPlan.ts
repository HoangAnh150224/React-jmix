import type { EntityClass } from "../model";
import type { FetchPlanNode, FetchPlan } from "./types";

class FetchPlanBuilder<T> {
  private node: FetchPlanNode = { fields: new Set<string>(), refs: {} };

  add(field: keyof T & string) {
    this.node.fields.add(field);
    return this;
  }

  ref<K extends keyof T & string>(prop: K, build: (b: FetchPlanBuilder<any>) => any) {
    const b = new FetchPlanBuilder<any>();
    build(b);
    this.node.refs[prop] = b.build();
    return this;
  }

  build(): FetchPlan {
    return this.node;
  }
}

export function fetchPlan<T>(_entity: EntityClass<T>) {
  return new FetchPlanBuilder<T>();
}
