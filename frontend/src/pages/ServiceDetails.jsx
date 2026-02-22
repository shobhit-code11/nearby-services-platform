import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";

function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchService();
  }, []);

  const fetchService = async () => {
    try {
      const response = await api.get(`services/${id}/`);
      setService(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={{ padding: "40px" }}>Loading...</p>;

  if (!service)
    return <p style={{ padding: "40px" }}>Service not found.</p>;

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "600px",
        margin: "40px auto",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>{service.name}</h2>

      <p><strong>Category:</strong> {service.category}</p>
      <p><strong>Rating:</strong> {service.rating || "N/A"}</p>
      <p><strong>Latitude:</strong> {service.latitude}</p>
      <p><strong>Longitude:</strong> {service.longitude}</p>
      <p><strong>Created At:</strong> {new Date(service.created_at).toLocaleString()}</p>

      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "20px",
          padding: "8px 16px",
          borderRadius: "8px",
          border: "none",
          background: "#111",
          color: "white",
          cursor: "pointer",
        }}
      >
        Back to Map
      </button>
    </div>
  );
}

export default ServiceDetails;