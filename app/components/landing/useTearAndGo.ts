import { useEffect, useRef, useState, type SyntheticEvent } from "react";

// precisa bater com a duração da animação do canhoto no Ticket.module.scss
const TEAR_MS = 650;

// rasga o bilhete e só depois segue para o destino (go)
export function useTearAndGo(go: () => void) {
  const [torn, setTorn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    // voltou do cache do navegador (bfcache): bilhete inteiro de novo
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) setTorn(false);
    };
    addEventListener("pageshow", onShow);

    //mesmo apos o rasgo do bilhete, se voltar a pagina ele restaura o bilhete
    return () => {
      removeEventListener("pageshow", onShow);
      clearTimeout(timer.current);
      setTorn(false);
    };
  }, []);


  function tear(event: SyntheticEvent) {
    // clique durante o rasgo é ignorado
    if (torn) return event.preventDefault();

    const native = event.nativeEvent as MouseEvent;
    if (native.ctrlKey || native.metaKey || native.shiftKey) return;

    // quem prefere menos movimento segue direto, sem rasgo
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault(); //segura a navegação
    setTorn(true); //CSS anima o rasgo
    timer.current = setTimeout(go, TEAR_MS);
  }

  return { torn, tear };
}