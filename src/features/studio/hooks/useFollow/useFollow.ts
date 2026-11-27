import { useEffect, useRef, type RefObject } from "react";

/** Keeps the `index`-th child of the list in view as it changes. */
export function useFollow<T extends HTMLElement>(index: number): RefObject<T | null> {
  const list = useRef<T | null>(null);
  useEffect(() => {
    list.current?.children[index]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [index]);
  return list;
}
