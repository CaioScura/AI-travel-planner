"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { MapPin } from "lucide-react";
import { SearchField } from "@/app/components/ui/SearchField";
import type { Place } from "@/app/lib/trip/types";
import { usePlanner } from "./PlannerProvider";
import styles from "./DestinationSearch.module.scss";

type SearchStatus = "idle" | "loading" | "done" | "error";

const MIN_CHARS = 2;
const DEBOUNCE_MS = 300;

/** Campo "Buscar cidade ou país" com sugestões enquanto digita */
export function DestinationSearch() {
  const { setDestination } = usePlanner();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Place[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const term = query.trim();
  const showList = open && term.length >= MIN_CHARS;
  const isLoading = status === "loading" && term.length >= MIN_CHARS;

  
  // Busca com "debounce": só chama a API 300 ms depois da última tecla
  useEffect(() => {
    if (term.length < MIN_CHARS) return;

    const controller = new AbortController(); // permite cancelar o pedido

    const timer = setTimeout(() => {
      setStatus("loading");
      fetch(`/api/geocode/search?q=${encodeURIComponent(term)}`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
        .then((places: Place[]) => {
          setResults(places);
          setActiveIndex(places.length > 0 ? 0 : -1);
          setStatus("done");
        })
        .catch((error: Error) => {
          // pedido cancelado de propósito (o usuário continuou digitando) não é erro
          if (error.name !== "AbortError") setStatus("error");
        });
    }, DEBOUNCE_MS);

    // nova tecla antes dos 300 ms? cancela o timer e o pedido anterior
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term]);

  function choose(place: Place) {
    setDestination(place);
    setQuery("");
    setResults([]);
    setOpen(false);
  }

  // Navegação pelo teclado: ↑ ↓ Enter Esc
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false); // Esc fecha a lista, mesmo sem resultados
      return;
    }
    if (!showList || results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault(); // impede o cursor de pular para o fim do texto
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      choose(results[activeIndex]);
    }
  }

  return (
    <div className={styles.search}>
      <SearchField
        loading={isLoading}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={handleKeyDown}
        placeholder="Buscar cidade ou país"
        aria-label="Buscar destino"
      />

      {showList && (
        <ul role="listbox" className={styles.list}>
          {status === "error" && <li className={styles.message}>Busca indisponível agora. Tente de novo.</li>}

          {status === "done" && results.length === 0 && (
            <li className={styles.message}>Nenhum lugar encontrado para “{term}”.</li>
          )}

          {status !== "error" &&
            results.map((place, i) => (
              <li
                key={`${place.name}-${place.coordinates.join(",")}`}
                role="option"
                aria-selected={i === activeIndex}
                // onMouseDown (e não onClick): acontece ANTES do campo perder o foco
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(place);
                }}
                onMouseEnter={() => setActiveIndex(i)}
                className={styles.option}
              >
                <MapPin />
                <div className={styles.optionText}>
                  <p>{place.name}</p>
                  <p>{[place.region, place.country].filter(Boolean).join(", ") || "País"}</p>
                </div>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}