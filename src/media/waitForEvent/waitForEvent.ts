/** Resolves on `event`, rejects on the element's "error" event. */
export function waitForEvent(target: HTMLMediaElement, event: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const done = (): void => {
      target.removeEventListener("error", fail);
      resolve();
    };
    const fail = (): void => {
      target.removeEventListener(event, done);
      reject(new Error(target.error?.message ?? "This file could not be decoded"));
    };
    target.addEventListener(event, done, { once: true });
    target.addEventListener("error", fail, { once: true });
  });
}
