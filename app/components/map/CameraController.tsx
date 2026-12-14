"use client";

import { useEffect, useRef } from "react";
import { useMap } from "react-map-gl/maplibre";
import { getBounds } from "@/app/lib/geo/bounds";
import { DESTINATION_ZOOM, INITIAL_VIEW, INITIAL_VIEW_3D, USER_LOCATION_ZOOM } from "@/app/lib/geo/config";
import { usePlanner } from "@/app/components/planner/PlannerProvider";



//margem de enquadramento do mapa
//no celular, com roteiro aberto, o painel de baixo fica mais alto (até 55% da tela)
function getMapPadding(hasTrip: boolean) {
  const isDesktop = window.matchMedia("(min-width: 768px)").matches;
  if (isDesktop) return { top: 110, bottom: 70, left: 440, right: 90 };

  const bottom = hasTrip ? Math.round(window.innerHeight * 0.55) + 24 : 260;
  return { top: 90, bottom, left: 40, right: 40 };
}


//inclinação e rotação da câmera em cada modo
function getTilt(is3D: boolean) {
  return is3D
    ? { pitch: INITIAL_VIEW_3D.pitch, bearing: INITIAL_VIEW_3D.bearing }
    : { pitch: 0, bearing: 0 };
}


//move a camera do mapa para enquadrar o roteiro, a localizacao
export function CameraController({ is3D }: { is3D: boolean }) {
  const { current: map } = useMap();
  const { location, trip, destination, selectedDay } = usePlanner();

  const origin = location.status === "found" ? location.coordinates : null;

  // guardado em ref: trocar o modo só inclina a câmera (efeito de baixo), sem reenquadrar tudo
  const is3DRef = useRef(is3D);

  useEffect(() => {
    is3DRef.current = is3D;
    map?.easeTo({ ...getTilt(is3D), duration: 1000 });
  }, [map, is3D]);

  useEffect(() => {
    if (!map) return;
    const padding = getMapPadding(Boolean(trip));
    const tilt = getTilt(is3DRef.current);


    // 1. Tem roteiro → enquadra as paradas do dia aberto no painel
    if (trip) {
      const points = trip.days[selectedDay].activities.map((a) => a.coordinates);
      if (points.length > 0) {
        map.fitBounds(getBounds(points), { padding, ...tilt, duration: 1600 });
      }
      return;
    }

    // 2. Escolheu um destino → voa até ele
    if (destination) {
      map.flyTo({ center: destination.coordinates, zoom: DESTINATION_ZOOM, padding, ...tilt, duration: 2000 });
      return;
    }

    // 3. Sem roteiro, mas sabemos onde o usuário está → voa até ele
    if (origin) {
      map.flyTo({ center: origin, zoom: USER_LOCATION_ZOOM, padding, ...tilt, duration: 2000 });
      return;
    }

    // 4. Nada disso → visão do mundo
    map.flyTo({ center: [INITIAL_VIEW.longitude, INITIAL_VIEW.latitude], zoom: INITIAL_VIEW.zoom, ...tilt, duration: 1200 });
  }, [map, origin, trip, destination, selectedDay]);

  return null;
}