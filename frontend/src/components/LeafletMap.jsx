import { useEffect, useRef } from 'react';

export default function LeafletMap({ center = [11.0721, 76.0740], zoom = 12, markers = [], showRoute = false, routeColor = '#66BB6A', serviceAreas = false }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    let L;

    const initMap = async () => {
      // Import Leaflet dynamically
      L = await import('leaflet');
      await import('leaflet/dist/leaflet.css');

      if (!isMounted || !mapRef.current) return;

      // Clean up previous map instance
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      // Fix default marker icon issues in bundled environment
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      });

      const techIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      const clientIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      const map = L.map(mapRef.current).setView(center, zoom);
      mapInstanceRef.current = map;

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      const leafletMarkers = [];
      markers.forEach((m) => {
        if (!m.lat || !m.lng) return;
        const icon = m.iconType === 'tech' ? techIcon : m.iconType === 'client' ? clientIcon : new L.Icon.Default();
        const marker = L.marker([m.lat, m.lng], { icon }).addTo(map);
        if (m.popupText) {
          marker.bindPopup(m.popupText);
        }
        leafletMarkers.push(marker);
      });

      if (leafletMarkers.length > 1) {
        const group = new L.featureGroup(leafletMarkers);
        map.fitBounds(group.getBounds().pad(0.15));
      }

      if (showRoute && markers.length >= 2) {
        const routePoints = markers.map(m => [m.lat, m.lng]);
        L.polyline(routePoints, {
          color: routeColor,
          weight: 4,
          opacity: 0.8,
          dashArray: '5, 10'
        }).addTo(map);
      }

      if (serviceAreas) {
        const malappuramBoundary = [
          [11.2000, 75.8000],
          [11.2500, 76.2500],
          [11.0000, 76.3500],
          [10.7500, 75.9500],
          [11.0500, 75.8500]
        ];

        L.polygon(malappuramBoundary, {
          color: '#66BB6A',
          fillColor: '#90EE90',
          fillOpacity: 0.2,
          weight: 2
        }).addTo(map)
        .bindPopup('Cool Zone Malappuram Core Service District');
      }
    };

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [center, zoom, markers, showRoute, routeColor, serviceAreas]);

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-inner border border-light-gray relative min-h-[300px]">
      <div ref={mapRef} className="w-full h-full absolute inset-0" />
    </div>
  );
}
