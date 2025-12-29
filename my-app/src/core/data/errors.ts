export class OptimisticLockError extends Error {
  constructor(public entityName: string, public id: string) {
    super(`Optimistic lock conflict for ${entityName}:${id}`);
    this.name = "OptimisticLockError";
  }
}

export class AccessDeniedError extends Error {
  constructor(public permission: string) {
    super(`Access denied: ${permission}`);
    this.name = "AccessDeniedError";
  }
}
