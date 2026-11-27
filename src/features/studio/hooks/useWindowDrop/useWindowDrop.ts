import { useEffect, useState } from "react";
import { firstFile } from "../../model";
import { useLatest } from "../useLatest";

/** Drop or paste a file anywhere on the page. Returns whether a file is being dragged over it. */
export function useWindowDrop(onFile: (file: File) => void): boolean {
  const [dragging, setDragging] = useState(false);
  const onFileRef = useLatest(onFile);

  useEffect(() => {
    const over = (event: DragEvent): void => {
      event.preventDefault();
      setDragging(true);
    };
    const leave = (event: DragEvent): void => {
      if (event.relatedTarget === null) setDragging(false);
    };
    const drop = (event: DragEvent): void => {
      event.preventDefault();
      setDragging(false);
      const file = firstFile(event.dataTransfer?.files);
      if (file) onFileRef.current(file);
    };
    const paste = (event: ClipboardEvent): void => {
      const file = firstFile(event.clipboardData?.items);
      if (file) onFileRef.current(file);
    };
    const listeners = [["dragover", over], ["dragleave", leave], ["drop", drop], ["paste", paste]] as const;
    listeners.forEach(([name, listener]) => window.addEventListener(name, listener as EventListener));
    return () => listeners.forEach(([name, listener]) => window.removeEventListener(name, listener as EventListener));
  }, [onFileRef]);

  return dragging;
}
