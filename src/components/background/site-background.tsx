import styles from "./site-background.module.css";

export function SiteBackground() {
  return (
    <div className={styles.root} aria-hidden="true">
      <div className={styles.glow} />
      <div className={styles.grain} />
      <div className={styles.vignette} />
    </div>
  );
}
