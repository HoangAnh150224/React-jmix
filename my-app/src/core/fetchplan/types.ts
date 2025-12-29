export type FetchPlanNode = {
  fields: Set<string>;
  refs: Record<string, FetchPlanNode>;
};

export type FetchPlan = FetchPlanNode;

export function nodeKey(node: FetchPlanNode): string {
  const fields = Array.from(node.fields).sort().join(",");
  const refs = Object.entries(node.refs)
    .sort(([a],[b]) => a.localeCompare(b))
    .map(([k,v]) => `${k}(${nodeKey(v)})`)
    .join(",");
  return `{f:[${fields}] r:[${refs}]}`;
}
