import type { ReactNode } from "react";
import { cn } from "@/app/lib/cn";
import styles from "./Section.module.scss";

type SectionProps = {
    id: string;
    eyebrow: string;
    title: string;
    aside?: ReactNode;
    children?: ReactNode;
    className?: string;
}

export function Section({ id, eyebrow, title, aside, children, className }: SectionProps){
    const titleId = `${id}-titulo`;

    return(
        <section id={id} aria-labelledby={titleId} className={cn(styles.section, className)}>
            <div className={styles.container}>
                <header className={styles.header}>

                <div>
                    <p className={styles.eyebrow}>{eyebrow}</p>
                    <h2 id={titleId} className={styles.title}>
                    {title}
                    </h2>
                </div>

                {aside && <p className={styles.aside}>{aside}</p>}
                </header>

                {children}
                
            </div>
        </section>

    );

}