import type { ReactNode } from "react";
import { cn } from "@/app/lib/cn";
import styles from "./Section.module.scss";
import { Reveal } from "../ui/Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  aside?: ReactNode;
  media?: ReactNode; // se vier, a seção vira 2 colunas: texto | media
  children?: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, aside, media, children, className }: SectionProps) {
  const titleId = `${id}-titulo`;

  return (
    <section id={id} aria-labelledby={titleId} className={cn(styles.section, className)}>
      {/* data-split liga o layout de 2 colunas no SCSS */}
      <div className={styles.container} data-split={media ? "" : undefined}>
        <div>
          
          <Reveal>
            <header className={styles.header}>
              <div>
                <h2 id={titleId} className={styles.title}>
                  {title}
                </h2>
              </div>

              {aside && <p className={styles.aside}>{aside}</p>}
            </header>
          </Reveal>

          {children}
        </div>

        {media && <div className={styles.media}>{media}</div>}
      </div>
    </section>
  );
}