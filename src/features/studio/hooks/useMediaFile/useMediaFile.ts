import { useCallback, useEffect, useState } from "react";
import { disposeMedia, loadMedia, type LoadedMedia } from "@/media";
import { errorMessage } from "../../model";

export interface MediaFile {
  readonly media: LoadedMedia | null;
  readonly loading: boolean;
  readonly error: string | null;
  readonly open: (file: File) => void;
}

export function useMediaFile(): MediaFile {
  const [media, setMedia] = useState<LoadedMedia | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const open = useCallback((file: File) => {
    setLoading(true);
    setError(null);
    loadMedia(file)
      .then(setMedia, (reason: unknown) => setError(errorMessage(reason)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(
    () => () => {
      if (media) disposeMedia(media);
    },
    [media],
  );

  return { media, loading, error, open };
}
