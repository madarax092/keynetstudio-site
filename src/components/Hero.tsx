import { Logo } from "./Logo";
import { site } from "@/content/site";
import styles from "./Hero.module.css";

// The reveal is pure CSS (see Hero.module.css).
export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.badge}>
        <Logo variant="badge" size={112} />
      </div>
      <h1 className={styles.tagline}>{site.tagline}</h1>
      <p className={styles.subline}>{site.subline}</p>
      <div className={styles.actions}>
        <a className={`${styles.btn} ${styles.primary}`} href="#projects">
          View projects
        </a>
        <a className={`${styles.btn} ${styles.secondary}`} href="#contact">
          Message me
        </a>
      </div>
      <span className={styles.cue} aria-hidden="true">
        SCROLL ↓
      </span>
    </section>
  );
}
