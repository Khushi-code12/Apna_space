import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Map({ coordinates, title }) {
  if (!coordinates || !coordinates.lat || !coordinates.lng) {
    return <div className="h-full w-full bg-slate-100 flex items-center justify-center text-slate-400 rounded-2xl">Location not available</div>;
  }

  const position = [coordinates.lat, coordinates.lng];

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden shadow-inner border border-slate-200 z-0 relative">
      <MapContainer center={position} zoom={15} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            {title || "Property Location"}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}