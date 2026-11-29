import { navLinks } from "@/app/lib/content";
import { cn } from "@/app/lib/cn";
import { ButtonLink } from "../ui/Button";
import { floatingCard, LogoLink } from "../ui/Logo";
import styles from "./NavBar.module.scss";

export function NavBar() {
  return (
    <header className={styles.header}>
      <LogoLink />

      <nav className={cn(floatingCard, styles.nav)}>
        <ul className={styles.links}>
          {navLinks.map((l) => (
            <li key={l.panel}>
              <button popoverTarget={l.panel} className={styles.link}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <ButtonLink href="/planejar" className={styles.cta}>
          Começar
        </ButtonLink>
      </nav>
    </header>
  );
}
