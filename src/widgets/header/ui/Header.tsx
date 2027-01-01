import { Link } from "react-router";

import { ThemeSwitcher } from "@/features/theme-switcher";
import LogoIcon from "@/shared/assets/icons/logo.svg?react";
import { ROUTES } from "@/shared/config/routes";

import styles from "./Header.module.css";

interface HeaderProps {
  className?: string;
}

export const Header = (props: HeaderProps) => {
  const { className } = props;

  return (
    <header className={`${styles.header} ${className ?? ""}`}>
      <Link to={ROUTES.HOME} className={styles.logo}>
        <LogoIcon width={30} height={30} />
        <span>Modular</span>
      </Link>

      <nav className={styles.nav}>
        <Link to={ROUTES.HOME}>Home</Link>
        <Link to={ROUTES.GUIDE}>Guide</Link>
        <Link to={ROUTES.PLANNER}>Planner</Link>
      </nav>

      <div className={styles.actions}>
        <ThemeSwitcher />
      </div>
    </header>
  );
};