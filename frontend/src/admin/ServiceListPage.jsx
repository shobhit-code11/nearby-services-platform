import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
function ServiceListPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [previousPage, setPreviousPage] = useState(null);
  const navigate = useNavigate();
  const { logout } = useAuth();
  const fetchServices = async (page = 1) => {
    setLoading(true);
    try {
      const response = await api.get(`services/?page=${page}`);

      setServices(response.data.results);
      setNextPage(response.data.next);
      setPreviousPage(response.data.previous);
      setCurrentPage(page);
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteService = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      await api.delete(`services/${id}/`);
      fetchServices(currentPage);
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  useEffect(() => {
    fetchServices(1);
  }, []);

  const handleLogout = () => {
  logout();
  navigate("/login");
};
  if (loading)
    return <div style={{ padding: "20px" }}>Loading services...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Panel - Services</h2>

      <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/admin/add")}>➕ Add Service</button>

        <button
          onClick={() => navigate("/admin/upload")}
          style={{ marginLeft: "10px" }}
        >
          📂 Bulk Upload
        </button>
        <button
          onClick={handleLogout}
          style={{ marginLeft: "auto", background: "red", color: "white" }}
        >
          🚪 Logout
        </button>
      </div>

      <table border="1" cellPadding="8" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Rating</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {services.map((service) => (
            <tr key={service.id}>
              <td>{service.name}</td>
              <td>{service.category}</td>
              <td>{service.rating || "N/A"}</td>
              <td>{service.latitude}</td>
              <td>{service.longitude}</td>
              <td>
                <button onClick={() => navigate(`/admin/edit/${service.id}`)}>
                  ✏ Edit
                </button>

                <button
                  onClick={() => deleteService(service.id)}
                  style={{ marginLeft: "10px", color: "red" }}
                >
                  ❌ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button
          disabled={!previousPage}
          onClick={() => fetchServices(currentPage - 1)}
        >
          ⬅ Previous
        </button>

        <span>Page {currentPage}</span>

        <button
          disabled={!nextPage}
          onClick={() => fetchServices(currentPage + 1)}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default ServiceListPage;
