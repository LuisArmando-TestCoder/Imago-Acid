/** The first file in a drop (FileList) or a paste (DataTransferItemList). */
export function firstFile(list: FileList | DataTransferItemList | undefined | null): File | null {
  if (!list) return null;
  if (list instanceof FileList) return list[0] ?? null;
  return Array.from(list).find((item) => item.kind === "file")?.getAsFile() ?? null;
}
