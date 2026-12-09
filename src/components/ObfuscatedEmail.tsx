"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./Contact.module.css";

type Props = { parts: [string, string] };

const subscribeNever = () => () => {};

const SUBJECT = "Hello from your portfolio";

const FALLBACK = "Email appears here when JavaScript is on. You can also find me on GitHub.";

/**
 * The address is assembled at runtime, only after mount, so the static HTML
 * (and no-JS visitors) never contain it or a mailto: link.
 */
export function ObfuscatedEmail({ parts }: Props) {
  // Server snapshot is null, so the address only exists after hydration on the client.
  const address = useSyncExternalStore(
    subscribeNever,
    () => parts.join("@"),
    () => null,
  );
  const [status, setStatus] = useState("");

  async function copy() {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed — select the address instead");
    }
  }

  return (
    <div className={styles.email}>
      {address ? (
        <>
          <a
            className={styles.primary}
            href={`mailto:${address}?subject=${encodeURIComponent(SUBJECT)}`}
          >
            Email me
          </a>
          <a className={styles.emailLink} href={`mailto:${address}`}>
            {address}
          </a>
          <button type="button" className={styles.copy} onClick={copy}>
            Copy email
          </button>
        </>
      ) : (
        <p className={styles.fallback}>{FALLBACK}</p>
      )}
      <span className={styles.status} aria-live="polite">
        {status}
      </span>
    </div>
  );
}
