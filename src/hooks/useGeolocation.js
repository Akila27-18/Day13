import { useState, useEffect } from "react";

export default function useGeolocation() {
  const [position, setPosition] = useState({ latitude: null, longitude: null });

  useEffect(() => {
    const success = (pos) => {
      const { latitude, longitude } = pos.coords;
      setPosition({ latitude, longitude });
    };
    const error = () => setPosition({ latitude: null, longitude: null });

    const watcher = navigator.geolocation.watchPosition(success, error);
    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  return position;
}
