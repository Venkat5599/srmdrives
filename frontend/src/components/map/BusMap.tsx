import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LiveLocation, RouteStop } from "@/types";
import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from "@/lib/constants";

interface BusMapProps {
  stops?: RouteStop[];
  busLocation?: LiveLocation | null;
  center?: [number, number];
  zoom?: number;
  className?: string;
  animated?: boolean;
}

const busIcon = L.divIcon({
  html: `<div class="bus-marker-animation" style="background:#3b82f6;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:16px;box-shadow:0 2px 8px rgba(59,130,246,0.5);">🚌</div>`,
  className: "",
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const stopIcon = L.divIcon({
  html: `<div style="background:#22c55e;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 2px 4px rgba(0,0,0,0.3);"></div>`,
  className: "",
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

export function BusMap({
  stops = [],
  busLocation,
  center = DEFAULT_MAP_CENTER,
  zoom = DEFAULT_MAP_ZOOM,
  className = "",
  animated = true,
}: BusMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const busMarkerRef = useRef<L.Marker | null>(null);
  const polylineRef = useRef<L.Polyline | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView(center, zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (stops.length > 0) {
      stops.forEach((stop) => {
        L.marker([stop.lat, stop.lng], { icon: stopIcon })
          .addTo(map)
          .bindPopup(`<b>${stop.stopName}</b><br>ETA: ${stop.etaMinutes} min`);
      });

      const routeCoords: [number, number][] = stops.map((s) => [s.lat, s.lng]);
      if (polylineRef.current) {
        polylineRef.current.setLatLngs(routeCoords);
      } else {
        polylineRef.current = L.polyline(routeCoords, {
          color: "#3b82f6",
          weight: 4,
          opacity: 0.7,
          dashArray: animated ? "10, 5" : undefined,
        }).addTo(map);
      }

      map.fitBounds(L.latLngBounds(routeCoords), { padding: [50, 50] });
    }
  }, [stops, animated]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !busLocation) return;

    const pos: [number, number] = [busLocation.lat, busLocation.lng];

    if (busMarkerRef.current) {
      if (animated) {
        busMarkerRef.current.setLatLng(pos);
      } else {
        busMarkerRef.current.setLatLng(pos);
      }
    } else {
      busMarkerRef.current = L.marker(pos, { icon: busIcon })
        .addTo(map)
        .bindPopup(
          `<b>Live Bus</b><br>Speed: ${busLocation.speed} km/h<br>${
            busLocation.currentStop ? `Current: ${busLocation.currentStop}` : "Moving"
          }`
        );
    }

    map.setView(pos, Math.max(map.getZoom(), 15));
  }, [busLocation, animated]);

  return (
    <div
      ref={mapRef}
      className={`w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden ${className}`}
    />
  );
}