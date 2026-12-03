"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { LoaderCircle, MapPin, MousePointerClick } from "lucide-react";
import type { Place } from "@/app/lib/trip/types";
import { usePlanner } from "./PlannerProvider";
import styles from "./DestinationSearch.module.scss";

type SearchStatus = "idle" | "loading" | "done" | "error";

const MIN_CHARS = 2;
const DEBOUNCE_MS = 300;


//mostra o destino escolhido ou busca enquanto o usuario digita
export function DestinationSearch() {
  const { destination, setDestination } = usePlanner();

  //null = não está digitando
  const [query, setQuery] = useState<string | null>(null);
  const [results, setResults] = useState<Place[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [activeIndex, setActiveIndex] = useState(-1);

  const typing = query !== null;
  const term = (query ?? "").trim();
  const showList = typing && term.length >= MIN_CHARS;
  const isLoading = status === "loading" && showList;
  const value = typing ? query : (destination?.name ?? "");


  //busca com debounce, só chama a API 300 ms depois
  useEffect(() => {
    if (term.length < MIN_CHARS) return;

    const controller = new AbortController();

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
          if (error.name !== "AbortError") setStatus("error");
        });
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term]);


  function choose(place: Place) {
    setDestination(place);
    setQuery(null);
    setResults([]);
  }

  function handleChange(text: string) {
    setQuery(text);
    // mexeu no texto de um destino já escolhido: ele deixa de valer até escolher de novo
    if (destination) setDestination(null);
  }


  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setQuery(null);
      return;
    }
    if (!showList || results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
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
      <label className={styles.field}>
        <span className={styles.label}>Para</span>
        <span className={styles.inputRow}>
          <input
            className={styles.input}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            
            onBlur={() => term.length === 0 && setQuery(null)}
            onKeyDown={handleKeyDown}
            placeholder="Cidade ou país"
            autoComplete="off"
          />
          {isLoading && <LoaderCircle className="spin" aria-label="Buscando" />}
        </span>
      </label>

      {/* destino escolhido: região e país embaixo, como no bilhete */}
      {destination && !typing && (
        <p className={styles.meta}>{[destination.region, destination.country].filter(Boolean).join(", ")}</p>
      )}

      {!destination && !typing && (
        <p className={styles.hint}>
          <MousePointerClick />
          ou clique no mapa para escolher a cidade
        </p>
      )}

      {showList && (
        <ul role="listbox" aria-label="Destinos encontrados" className={styles.list}>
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
                
                //onMouseDown acontece ANTES do campo perder o foco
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