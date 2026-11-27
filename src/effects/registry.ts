import { aura } from "./aura";
import { cross } from "./cross";
import { dither } from "./dither";
import { ember } from "./ember";
import { gel } from "./gel";
import { prism } from "./prism";
import { riso } from "./riso";
import { signal } from "./signal";
import { thermal } from "./thermal";
import type { Effect } from "./types";

export const EFFECTS: readonly Effect[] = [aura, signal, ember, prism, gel, riso, cross, thermal, dither];
