import styles from "./Nav.module.css";

const TABS = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  return (
    <header className={styles.bar}>
      <a className={styles.wordmark} href="#top">
        KeyNet <span className={styles.studio}>STUDIO</span>
      </a>
      <nav aria-label="Primary" className={styles.nav}>
        <ul className={styles.tabs}>
          {TABS.map((t) => (
            <li key={t.href}>
              <a
                href={t.href}
                className={t.label === "Contact" ? `${styles.tab} ${styles.contact}` : styles.tab}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
