import type { ComponentProps } from "react";
import { LoaderCircle, Search, type LucideIcon } from "lucide-react";
import { cn } from "@/app/lib/cn";
import styles from "./SearchField.module.scss";

type SearchFieldProps = Omit<ComponentProps<"input">, "size"> & {
  icon?: LucideIcon; // ícone da esquerda (padrão: lupa)
  loading?: boolean; // troca o ícone por um spinner
  size?: "sm" | "md";
};

/** Campo de busca arredondado com ícone (o resto das props vai para o <input>) */
export function SearchField({ icon: Icon = Search, loading = false, size = "md", className, ...inputProps }: SearchFieldProps) {
  return (
    // <label> em volta: clicar em qualquer parte do campo foca o input
    <label className={cn(styles.root, className)} data-size={size}>
      {loading ? <LoaderCircle className={styles.spinner} aria-hidden /> : <Icon className={styles.icon} aria-hidden />}
      <input className={styles.input} {...inputProps} />
    </label>
  );
}
