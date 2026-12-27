import styles from "./page.module.css";
import ClientDashboardComponents from "../components/client-dashboard-components/client-dashboard-components";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <ClientDashboardComponents logo={<h1>Snippy</h1>} />
      </main>
    </div>
  );
}
