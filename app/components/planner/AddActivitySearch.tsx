"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Plus } from "lucide-react";
import { SearchField } from "@/app/components/ui/SearchField";
import { categories } from "@/app/lib/trip/categories";
import type { LngLat, PlaceSuggestion } from "@/app/lib/trip/types";
import { usePlanner } from "./PlannerProvider";
import styles from "./AddActivitySearch.module.scss";

type SearchStatus = "idle" | "loading" | "done" | "error";

const MIN_CHARS = 2;
const DEBOUNCE_MS = 300;


//campo "Adicionar parada": busca lugares perto do roteiro e põe no fim do dia
export function AddActivitySearch({ near }: { near: LngLat }) {
  const { addActivity } = usePlanner();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceSuggestion[]>([]);
  const [status, setStatus] = useState<SearchStatus>("idle");

  const term = query.trim();
  const showList = term.length >= MIN_CHARS && status !== "idle";
  const [lng, lat] = near;


  // mesmo "debounce" da busca de destino (etapa 11)
  useEffect(() => {
    if (term.length < MIN_CHARS) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setStatus("loading");
      const params = new URLSearchParams({ q: term, lng: String(lng), lat: String(lat) });
      fetch(`/api/geocode/nearby?${params}`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
        .then((places: PlaceSuggestion[]) => {
          setResults(places);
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
  }, [term, lng, lat]);


  function choose(place: PlaceSuggestion) {
    addActivity(place);
    setQuery(""); // limpa para adicionar outra, se quiser
    setResults([]);
    setStatus("idle");
  }

  
  return (
    <div className={styles.search}>
      <SearchField
        size="sm"
        icon={Plus}
        loading={status === "loading" && term.length >= MIN_CHARS}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          // Enter escolhe o primeiro resultado
          if (e.key === "Enter" && results[0]) choose(results[0]);
          if (e.key === "Escape") setQuery("");
        }}
        placeholder="Adicionar parada (praias, templo, comidas)"
        aria-label="Adicionar parada"
      />

      {/* a lista fica DENTRO do painel (e não flutuando), pois o painel rola */}
      {showList && (
        <ul className={styles.list}>
          {status === "error" && <li className={styles.message}>Busca indisponível agora.</li>}
          {status === "done" && results.length === 0 && (
            <li className={styles.message}>Nada encontrado por perto para “{term}”.</li>
          )}

          {status !== "error" &&
            results.map((place) => {
              const { color, icon: Icon, label } = categories[place.category];
              return (
                <li key={`${place.name}-${place.coordinates.join(",")}`}>
                  <button onClick={() => choose(place)} className={styles.option}>
                    <span className={styles.badge} style={{ "--category-color": color } as CSSProperties} title={label}>
                      <Icon />
                    </span>
                    <span className={styles.text}>
                      <span className={styles.name}>{place.name}</span>
                      {place.address && <span className={styles.address}>{place.address}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
        </ul>
      )}
    </div>
  );
}