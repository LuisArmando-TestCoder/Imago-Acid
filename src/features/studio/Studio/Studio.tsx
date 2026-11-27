"use client";

import type { JSX } from "react";
import { BalancePanel, EffectPicker, ExportBar, GrainOverlay, Lock, Masthead, ParamControls, PassLog, Stage, Timeline } from "../components";
import { useBalance, useParamPanel, useStudio, useStudioEngine, useWindowDrop } from "../hooks";
import { exportLabel, timelineUsesTime } from "../model";
import styles from "./Studio.module.scss";

export function Studio(): JSX.Element {
  const studio = useStudio();
  const balance = useBalance(studio);
  const engine = useStudioEngine(studio, balance);
  const panel = useParamPanel(studio, balance);
  const dragging = useWindowDrop(studio.open);
  const { media, effect } = studio;
  const { locked, status } = engine.exporter;
  return (
    <div className={styles.studio}>
      <Masthead />
      <Lock locked={locked} className={styles.controls}>
        <EffectPicker effects={studio.effects} activeId={effect.id} onSelect={studio.selectEffect} />
        <ParamControls owner={effect.id} {...panel} manual={balance.controls.settings.manual} onToggleAuto={balance.controls.toggleManual} />
      </Lock>
      <Stage
        canvasRef={engine.canvasRef}
        media={media}
        reveal={engine.reveal}
        liveMs={engine.liveMs}
        effectName={effect.name}
        busy={locked ? exportLabel(status, true) : null}
        dragging={dragging}
        loading={studio.loading}
        error={studio.error ?? engine.rendererError}
        onFile={studio.open}
        footer={media?.kind === "motion" && <Timeline media={media} playhead={studio.playhead} timeline={studio.timeline} locked={locked} />}
      />
      <aside className={styles.side}>
        <Lock locked={locked}>
          <BalancePanel balance={balance} hasMedia={media !== null} />
        </Lock>
        <PassLog reveal={engine.reveal} aspect={media ? media.size.width / media.size.height : 1} thumbs={engine.thumbs} />
      </aside>
      <ExportBar
        media={media}
        phase={engine.reveal.phase}
        status={status}
        loading={studio.loading}
        suggestedRate={timelineUsesTime(studio.timeline.timeline) ? 60 : "source"}
        onExport={engine.exporter.run}
        onCancel={engine.exporter.cancel}
        onFile={studio.open}
      />
      <GrainOverlay />
    </div>
  );
}
