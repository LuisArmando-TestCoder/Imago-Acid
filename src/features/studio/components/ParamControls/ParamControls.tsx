import type { JSX } from "react";
import type { ParamValue, ParamValues } from "@/engine";
import type { ParamSpec } from "@/effects";
import { MOTION_GROUP, TRANSITION_GROUP } from "@/motion";
import { groupParams } from "../../model";
import { SectionTitle } from "../SectionTitle";
import { ParamGroupSection } from "./ParamGroupSection";
import styles from "./ParamControls.module.scss";

interface Props {
  /** Names the panel's groups, so they reopen fresh when the effect changes. */
  readonly owner: string;
  readonly params: readonly ParamSpec[];
  /** What is in force now: the user's values, overlaid with what the homeostat holds. */
  readonly values: ParamValues;
  readonly manual: readonly string[];
  readonly onChange: (id: string, value: ParamValue) => void;
  readonly onToggleAuto: (id: string) => void;
}

/** Groups open at first: the colours, the effect's own controls, and a clip's Motion and Transition. */
const OPEN_GROUPS = 2;
const ALWAYS_OPEN = new Set([MOTION_GROUP, TRANSITION_GROUP]);

export function ParamControls({ owner, params, values, manual, onChange, onToggleAuto }: Props): JSX.Element {
  return (
    <section className={styles.controls} aria-labelledby="tune-title">
      <SectionTitle id="tune-title" index="02" title="Tune" aside={`${params.length} controls`} />
      <div>
        {groupParams(params).map((group, index) => (
          <ParamGroupSection
            key={`${owner}:${group.name}`}
            group={group}
            open={index < OPEN_GROUPS || ALWAYS_OPEN.has(group.name)}
            values={values}
            manual={manual}
            onChange={onChange}
            onToggleAuto={onToggleAuto}
          />
        ))}
      </div>
    </section>
  );
}
