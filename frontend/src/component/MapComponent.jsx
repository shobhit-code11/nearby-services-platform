import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import { useEffect, useState } from "react";
import api from "../api/api";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useNavigate } from "react-router-dom";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function MapComponent() {
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState("");
  const [radius, setRadius] = useState(5);
  const [userLocation, setUserLocation] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(true);

  const navigate = useNavigate();

  // Get current location on load
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setUserLocation([lat, lng]);
        setLoadingLocation(false);

        // 🔥 Automatically fetch nearby on load
        try {
          const response = await api.get(
            `nearby/?lat=${lat}&lng=${lng}&radius=${radius}`,
          );

          setServices(response.data);
        } catch (error) {
          console.error(error);
        }
      },
      () => {
        setErrorMessage("Location permission denied.");
        setLoadingLocation(false);
      },
    );
  }, []);

  // Fetch all services (category filter)
  //   useEffect(() => {
  //     fetchServices(category);
  //   }, [category]);

  const fetchServices = async (selectedCategory = "") => {
    try {
      const url = selectedCategory
        ? `services/?category=${selectedCategory}`
        : "services/";

      const response = await api.get(url);
      setServices(response.data.results);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchNearbyServices = async () => {
    if (!userLocation) {
      alert("Location not ready yet");
      return;
    }

    const [lat, lng] = userLocation;
    console.log("Using current location:", lat, lng);

    try {
      const response = await api.get(
        `nearby/?lat=${lat}&lng=${lng}&radius=${radius}&category=${category}`,
      );

      setServices(response.data);
    } catch (error) {
      console.error(error);
      setErrorMessage("Error fetching nearby services.");
    }
  };

  if (loadingLocation) {
    return <div style={{ padding: "20px" }}>Detecting location...</div>;
  }

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: "90px",
          left: "10px",
          zIndex: 1000,
          background: "white",
          padding: "12px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <label style={{ fontWeight: "600" }}>Radius (km)</label>

        <input
          type="number"
          min="1"
          value={radius}
          onChange={(e) => setRadius(e.target.value)}
        />

        <button onClick={fetchNearbyServices}>Search 📌 Nearby</button>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          <option value="hospital">Hospitals</option>
          <option value="atm">ATMs</option>
          <option value="shop">Shops</option>
          <option value="other">Others</option>
        </select>

        {errorMessage && (
          <div style={{ color: "red", fontSize: "14px" }}>{errorMessage}</div>
        )}
      </div>

      {/* Map */}
      <MapContainer
        center={userLocation}
        zoom={15}
        style={{ height: "100vh", width: "100vw" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {services
          .filter(
            (service) =>
              service.latitude !== undefined && service.longitude !== undefined,
          )
          .map((service) => (
            <Marker
              key={service.id}
              position={[service.latitude, service.longitude]}
              eventHandlers={{
                click: () => navigate(`/service/${service.id}`),
              }}
            >
              {/* Hover Tooltip */}
              <Tooltip direction="top" offset={[0, -10]} opacity={0.9}>
                <strong>{service.category}</strong>
              </Tooltip>

              {/* Click Popup */}
              <Popup>
                <strong>{service.name}</strong>
                <br />
                Category: {service.category}
                <br />
                Rating: {service.rating || "N/A"}
                {service.distance && (
                  <>
                    <br />
                    Distance: {service.distance.toFixed(2)} km
                  </>
                )}
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </>
  );
}

export default MapComponent;
