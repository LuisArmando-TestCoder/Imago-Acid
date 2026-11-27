import { cycle } from "./cycle";
import { exposure } from "./exposure";
import { extract } from "./extract";
import { ghost } from "./ghost";
import { liquid } from "./liquid";
import { melt } from "./melt";
import { slitscan } from "./slitscan";
import { stutter } from "./stutter";
import { timesplit } from "./timesplit";
import { trails } from "./trails";
import { tunnel } from "./tunnel";
import type { Motion } from "./types";

export const MOTIONS: readonly Motion[] = [ghost, trails, exposure, tunnel, melt, liquid, cycle, timesplit, slitscan, extract, stutter];
