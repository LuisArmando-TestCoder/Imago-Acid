import { useCallback, useEffect, useState } from "react";
import type { Effect } from "@/effects";
import { errorMessage, loadReference, type Reference } from "../../model";

export interface ReferenceHandle {
  /** The user's own reference for this effect if they chose one, else the effect's default. */
  readonly reference: Reference | null;
  readonly error: string | null;
  readonly choose: (file: File) => void;
  /** Drops the user's reference: back to the effect's default. */
  readonly restore: () => void;
  /** Any effect's reference (loading its default if need be): for ranges that use other effects. */
  readonly referenceFor: (effect: Effect) => Promise<Reference | null>;
}

type ByKey = Readonly<Record<string, Reference>>;

export function useReference(effect: Effect): ReferenceHandle {
  const [defaults, setDefaults] = useState<ByKey>({});
  const [customs, setCustoms] = useState<ByKey>({});
  const [error, setError] = useState<string | null>(null);
  const path = effect.reference;
  const custom = customs[effect.id];

  useEffect(() => {
    if (!path || defaults[path]) return undefined;
    let alive = true;
    loadReference(path).then(
      (loaded) => alive && setDefaults((all) => ({ ...all, [path]: loaded })),
      (reason: unknown) => alive && setError(errorMessage(reason)),
    );
    return () => {
      alive = false;
    };
  }, [path, defaults]);

  const replace = useCallback(
    (next: Reference | null) => {
      if (custom) URL.revokeObjectURL(custom.url);
      setCustoms((all) => {
        const others = Object.fromEntries(Object.entries(all).filter(([id]) => id !== effect.id));
        return next ? { ...others, [effect.id]: next } : others;
      });
    },
    [effect.id, custom],
  );
  const choose = useCallback(
    (file: File) => {
      setError(null);
      loadReference(file).then(replace, (reason: unknown) => setError(errorMessage(reason)));
    },
    [replace],
  );
  const restore = useCallback(() => replace(null), [replace]);
  const referenceFor = useCallback(
    async (other: Effect) => {
      const own = customs[other.id] ?? (other.reference ? defaults[other.reference] : undefined);
      if (own) return own;
      return other.reference ? loadReference(other.reference) : null;
    },
    [customs, defaults],
  );

  return { reference: custom ?? (path ? defaults[path] : undefined) ?? null, error, choose, restore, referenceFor };
}
