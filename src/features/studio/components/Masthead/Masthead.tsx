import type { JSX } from "react";
import styles from "./Masthead.module.scss";

export function Masthead(): JSX.Element {
  return (
    <header className={styles.masthead}>
      <h1 className={styles.wordmark}>
        Imago<em className={styles.acid}>acid</em>
      </h1>
      <p className={styles.manifesto}>
        Shader passes, live, in your browser.
        <br />
        Nothing you drop here leaves this tab.
      </p>
      <ul className={styles.specs}>
        <li>WebGL2</li>
        <li>Image · Video</li>
        <li>No upload</li>
      </ul>
    </header>
  );
}
