import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
import styles from "./Layout.module.css";
export default function Layout() {
  return (
    <div className={styles.container}>
      <Navigation />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
