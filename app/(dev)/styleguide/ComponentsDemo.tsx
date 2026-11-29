"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, LoaderCircle, MapPin, Minus, Plus, Trash2 } from "lucide-react";
import { Button, ButtonLink } from "@/app/components/ui/Button";
import { GlassPanel } from "@/app/components/ui/GlassPanel";
import { IconButton } from "@/app/components/ui/IconButton";
import { Notice } from "@/app/components/ui/Notice";
import { Panel } from "@/app/components/ui/Panel";
import { SearchField } from "@/app/components/ui/SearchField";
import styles from "./styleguide.module.scss";

/** Os componentes de components/ui, com todas as variantes (é client: tem estado) */
export function ComponentsDemo() {
  const [query, setQuery] = useState("");

  return (
    <div className={styles.components}>
      <Demo name="Button" hint='variant="primary | glass | link" · size="md | lg" · fullWidth'>
        <div className={styles.row}>
          <Button>Primário</Button>
          <Button size="lg">Primário grande</Button>
          <Button variant="glass">Vidro</Button>
          <Button disabled>Desativado</Button>
          <Button variant="link">
            Botão link <ArrowRight />
          </Button>
          <ButtonLink href="/planejar" variant="glass">
            ButtonLink (navega)
          </ButtonLink>
        </div>
      </Demo>

      <Demo name="IconButton" hint='tone="soft | surface | danger" · size="sm | md"'>
        <div className={styles.row}>
          <IconButton icon={ChevronUp} label="Subir" />
          <IconButton icon={ChevronDown} label="Descer" disabled />
          <IconButton icon={Trash2} label="Remover" tone="danger" />
          <IconButton icon={Minus} label="Menos" tone="surface" size="md" />
          <IconButton icon={Plus} label="Mais" tone="surface" size="md" />
        </div>
      </Demo>

      <Demo name="SearchField" hint='size="md | sm" · loading · icon'>
        <div className={styles.stackNarrow}>
          <SearchField placeholder="Buscar cidade ou país" value={query} onChange={(e) => setQuery(e.target.value)} />
          <SearchField placeholder="Carregando…" loading defaultValue="Kyoto" />
          <SearchField size="sm" icon={Plus} placeholder="Adicionar parada (ex.: ramen)" />
        </div>
      </Demo>

      <Demo name="Notice" hint='tone="info | warning | danger" · icon'>
        <div className={styles.stackNarrow}>
          <Notice>Roteiro de exemplo. Escolha um destino para gerar o seu.</Notice>
          <Notice tone="warning" icon={MapPin}>Não achamos no mapa: Restaurante Inventado.</Notice>
          <Notice tone="danger">A IA está sobrecarregada. Tente de novo em alguns minutos.</Notice>
        </div>
      </Demo>

      <Demo name="Carregando" hint='qualquer ícone + className="spin" (utilitário global)'>
        <span className={styles.accentText}>
          <LoaderCircle className="spin" /> Calculando os caminhos a pé…
        </span>
      </Demo>

      <Demo name="GlassPanel + Panel" hint='variant="default | strong | dark" · Panel = popover nativo'>
        <div className={styles.glassStage}>
          <GlassPanel className={styles.demoPanel}>default</GlassPanel>
          <GlassPanel variant="strong" className={styles.demoPanel}>strong</GlassPanel>
          <GlassPanel variant="dark" className={styles.demoPanel}>dark</GlassPanel>
          <Button variant="glass" popoverTarget="demo-panel">
            Abrir Panel
          </Button>
        </div>
        <Panel id="demo-panel" title="Painel de exemplo" subtitle="Fecha com Esc, clicando fora ou no X">
          <p>Conteúdo do painel. Abre e fecha sem nenhum JavaScript nosso.</p>
        </Panel>
      </Demo>
    </div>
  );
}

function Demo({ name, hint, children }: { name: string; hint: string; children: React.ReactNode }) {
  return (
    <div className={styles.demo}>
      <p className={styles.demoName}>
        {name} <code className={styles.hint}>{hint}</code>
      </p>
      {children}
    </div>
  );
}
