"use client";

import { useState } from "react";

import Map, { Marker, type MapLayerMouseEvent } from "react-map-gl/maplibre";
import { setWorkerUrl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { INITIAL_VIEW } from "@/app/lib/geo/config";
import { usePlanner } from "@/app/components/planner/PlannerProvider";
import type { Place } from "@/app/lib/trip/types";

import { useMapStyle } from "./useMapStyle";
import { useMapMode } from "./useMapMode";
import { MapModeToggle } from "./MapModeToggle";
import { CameraController } from "./CameraController";
import { UserLocationDot } from "./UserLocationDot";
import { MapPin } from "./MapPin";
import { RouteLine } from "./RouteLine";

import { useDestinationPicker } from "./useDestinationPicker";
import { DestinationCard } from "./DestinationCard";
import { DestinationPin } from "./DestinationPin";
import styles from "./TripMap.module.scss";

import { StopCard } from "@/app/components/planner/StopCard";


//maplibre processa os dados do mapa num worker
//arquivo é copiado para public/ no postinstall; aqui dizemos onde ele está
setWorkerUrl("/maplibre-gl-worker.mjs");

//mapa real(MapLibre + OpenFreeMap) ocupando a tela toda, atrás do conteúdo
export function TripMap() {
  const [mapMode, setMapMode] = useMapMode();
  const mapStyle = useMapStyle(mapMode);
    const { location, trip, destination, setDestination, selectedDay, dayRoute, selectedStop, setSelectedStop } =usePlanner();
  const picker = useDestinationPicker();

  
  //destino que o usuario clicou no mapa
  const [pickedWith, setPickedWith] = useState<Place | null>(null);
  const showCard = picker.candidate && !trip && pickedWith === destination;

  const day = trip?.days[selectedDay];

  function handleMapClick(event: MapLayerMouseEvent) {
    const path = event.originalEvent.composedPath();
    const clickedOnMarker = path.some(
      (el) => el instanceof HTMLElement && el.classList.contains("maplibregl-marker"),
    );
    if (clickedOnMarker) return;


    if (trip) {
      setSelectedStop(null);
      return;
    }

    const { lng, lat } = event.lngLat.wrap();

    setPickedWith(destination);
    picker.pick([lng, lat]);
  }



  // Enquanto o estilo carrega, mostra só o fundo na cor do terreno
  if (!mapStyle) {
    return <div className={styles.loading} />;
  }

  return (
    <div className={styles.map}>
      <Map
        initialViewState={INITIAL_VIEW}
        mapStyle={mapStyle}
        style={{ width: "100%", height: "100%" }}
        attributionControl={{ compact: true }}
        onClick={handleMapClick}
      >
        <CameraController is3D={mapMode === "3d"} />

        {/*localização do usuário*/}
        {location.status === "found" && (
          <Marker longitude={location.coordinates[0]} latitude={location.coordinates[1]} anchor="center">
            <UserLocationDot />
          </Marker>
        )}


        {/*destino escolhido*/}
        {destination && !trip && (
          <Marker longitude={destination.coordinates[0]} latitude={destination.coordinates[1]} anchor="bottom">
            <DestinationPin label={destination.name} />
          </Marker>
        )}


        {showCard && picker.candidate && (
          <Marker
            longitude={picker.candidate.coordinates[0]}
            latitude={picker.candidate.coordinates[1]}
            anchor="bottom"
            offset={[0, -10]}
          >
            <DestinationCard
              candidate={picker.candidate}
              onConfirm={(place) => {
                setDestination(place);
                picker.clear();
              }}
              onClose={picker.clear}
            />
          </Marker>
        )}

        {/*roteiro*/}
        {day && (
          <>

            {/* caminho da rota */}
            <RouteLine
              coordinates={dayRoute.route?.path ?? day.activities.map((a) => a.coordinates)}
              approximate={!dayRoute.route}
            />
            

            {day.activities.map((activity, i) => (
              <Marker
                key={activity.id}
                longitude={activity.coordinates[0]}
                latitude={activity.coordinates[1]}
                anchor="bottom"
                style={{ zIndex: activity.id === selectedStop ? 1 : 0 }}
                onClick={() => setSelectedStop(activity.id)}
              >
                <MapPin
                  category={activity.category}
                  index={i + 1}
                  delay={600 + i * 120}
                  selected={activity.id === selectedStop}
                />
              </Marker>
            ))}
          </>
        )}
      </Map>

      <MapModeToggle mode={mapMode} onChange={setMapMode} />
      <StopCard />
    </div>
  );
}