import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/api";

function EditServicePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    rating: "",
    latitude: "",
    longitude: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch service by ID
  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await api.get(`services/${id}/`);
        const service = response.data;

        setFormData({
          name: service.name,
          category: service.category,
          rating: service.rating || "",
          latitude: service.latitude,
          longitude: service.longitude,
        });
      } catch (err) {
        console.error("Error fetching service:", err);
        setError("Failed to load service");
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await api.put(`services/${id}/`, {
        name: formData.name,
        category: formData.category,
        rating: formData.rating || null,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
      });

      navigate("/admin");
    } catch (err) {
      console.error("Update failed:", err);
      setError("Failed to update service");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading service...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Service</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <input
          name="name"
          placeholder="Service Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="hospital">Hospital</option>
          <option value="atm">ATM</option>
          <option value="shop">Shop</option>
          <option value="other">Other</option>
        </select>
        <br /><br />

        <input
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="latitude"
          placeholder="Latitude"
          value={formData.latitude}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="longitude"
          placeholder="Longitude"
          value={formData.longitude}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Service"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin")}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>

        {error && (
          <div style={{ color: "red", marginTop: "10px" }}>
            {error}
          </div>
        )}
      </form>
    </div>
  );
}

export default EditServicePage;