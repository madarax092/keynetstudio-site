import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found | KeyNetStudio",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <Logo variant="badge" size={72} />
      <h1 className={styles.heading}>Page not found</h1>
      <p className={styles.text}>That page does not exist or has moved.</p>
      <Link className={styles.home} href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
