import { useGeolocation } from "../hooks";

export default function GeolocationDemo() {
  const { latitude, longitude } = useGeolocation();

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Geolocation Demo</h1>
      <p>Latitude: {latitude ?? "-"}</p>
      <p>Longitude: {longitude ?? "-"}</p>
    </div>
  );
}
