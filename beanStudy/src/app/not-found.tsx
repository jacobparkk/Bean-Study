import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>404 – Page Not Found</h1>
      <p className={styles.subtitle}>This study spot doesn’t exist.</p>

      <Link href="/locations">
        <button className={styles.button}>Back to Study Spots</button>
      </Link>
    </div>
  );
}
