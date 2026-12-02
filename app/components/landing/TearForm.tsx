"use client";

import { useRef, type ReactNode } from "react";
import { useTearAndGo } from "./useTearAndGo";

type TearFormProps = {
  action: string;
  className?: string;
  children: ReactNode;
};

//<form> que rasga a parte de baixo antes de enviar
export function TearForm({ action, className, children }: TearFormProps) {
  const ref = useRef<HTMLFormElement>(null);

  //submit() nativo, envia sem disparar o onSubmit de novo
  //500 duração da animação "hero-tear" no Hero.module.scss
  const { torn, tear } = useTearAndGo(() => ref.current?.submit(), 500);

  return (
    <form ref={ref} action={action} className={className} data-torn={torn || undefined} onSubmit={tear}>
      {children}
    </form>
  );
}