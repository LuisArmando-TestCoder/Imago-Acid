import { useEffect, useState } from "react";
import { createTrialBench, type TrialBench } from "../../model";

/** The homeostat's small second renderer, alive as long as the studio. */
export function useTrialBench(): TrialBench {
  const [bench] = useState(createTrialBench);
  useEffect(() => () => bench.dispose(), [bench]);
  return bench;
}
