// @ts-ignore whatever
const PROD: boolean = process?.env?.NODE_ENV === "production";
const DEFAULT = "Invariant failed" as const;

/** Asserts that condition is truthy, throws an error with the given message otherwise. */
export function invariant<T>(condition: T, message: string): asserts condition {
  if (condition) return;
  if (PROD) {
    throw new Error(DEFAULT);
  } else {
    throw new Error(message);
  }
}
