import type { ReactNode } from "react";
import styles from "./Reveal.module.css";

/**
 * CSS-only scroll reveal. All motion lives in Reveal.module.css behind
 * `prefers-reduced-motion: no-preference` and `@supports (animation-timeline: view())`,
 * so unsupported browsers, reduced-motion and no-JS visitors see static, visible content.
 */
export function Reveal({ children }: { children: ReactNode }) {
  return <div className={styles.reveal}>{children}</div>;
}
