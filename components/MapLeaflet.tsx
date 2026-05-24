"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { contact } from "@/lib/rooms";

/**
 * Interactive Leaflet map with a custom gold pin anchored to the real address.
 * - Tiles: CARTO Dark (matches the site's cinematic palette, no API key required).
 * - Marker uses an HTML divIcon so the gold teardrop + address chip render as one unit;
 *   geo-anchored, so zoom in/out and pan keep the pin nailed to проспект Вернадского, 29.
 * - Touch + scroll + pinch + double-click zoom all work natively on phone, iPad, desktop.
 */
export function MapLeaflet() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const { lat, lng } = contact.mapCenter;
    const map = L.map(containerRef.current, {
      center: [lat, lng],
      zoom: 16,
      minZoom: 12,
      maxZoom: 18,
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: true,
      touchZoom: true,
      doubleClickZoom: true,
      dragging: true,
    });
    mapRef.current = map;

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &middot; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      },
    ).addTo(map);

    const pinHtml = `
      <div class="rooms-pin">
        <div class="rooms-pin__chip">
          <span class="rooms-pin__dot"></span>
          <span>проспект Вернадского, 29</span>
        </div>
        <svg viewBox="0 0 32 44" class="rooms-pin__svg" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="rooms-leaflet-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#ffe48a"/>
              <stop offset="0.55" stop-color="#ffb33d"/>
              <stop offset="1" stop-color="#c4691a"/>
            </linearGradient>
          </defs>
          <path
            d="M16 1.5C8.27 1.5 2 7.77 2 15.5c0 10.5 14 27 14 27s14-16.5 14-27C30 7.77 23.73 1.5 16 1.5z"
            fill="url(#rooms-leaflet-gold)"
            stroke="#0a0809"
            stroke-width="2"
          />
          <circle cx="16" cy="15.5" r="5" fill="#0a0809"/>
          <circle cx="14.5" cy="14" r="1.2" fill="#ffd170" opacity="0.7"/>
        </svg>
      </div>
    `;

    const icon = L.divIcon({
      html: pinHtml,
      className: "rooms-pin-wrapper",
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    L.marker([lat, lng], { icon, interactive: false, keyboard: false }).addTo(
      map,
    );

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full"
      aria-label="Карта THE ROOMS — проспект Вернадского, 29"
    />
  );
}
