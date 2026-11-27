import { useLayoutEffect, useRef, type RefObject } from "react";

/** A ref that always holds the latest value, for loops that must not restart on every change. */
export function useLatest<T>(value: T): RefObject<T> {
  const ref = useRef(value);
  useLayoutEffect(() => {
    ref.current = value;
  }, [value]);
  return ref;
}
