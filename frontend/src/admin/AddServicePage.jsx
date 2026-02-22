import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function AddServicePage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    rating: "",
    latitude: "",
    longitude: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.post("services/", {
        name: formData.name,
        category: formData.category,
        rating: formData.rating || null,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
      });

      navigate("/admin");
    } catch (error) {
      console.error(error);
      setError("Failed to create service (Admin login required)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add New Service</h2>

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

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Service"}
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

export default AddServicePage;