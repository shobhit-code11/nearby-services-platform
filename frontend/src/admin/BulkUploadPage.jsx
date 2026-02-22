import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function BulkUploadPage() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await api.post("services/bulk-upload/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage("Bulk upload successful ✅");

      // Redirect after short delay
      setTimeout(() => {
        navigate("/admin");
      }, 1500);
    } catch (err) {
      console.error("Bulk upload failed:", err);
      setError("Bulk upload failed. Make sure you are logged in and file format is correct.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bulk Upload Services</h2>

      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept=".csv,.json"
          onChange={handleFileChange}
        />
        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload File"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin")}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>
      </form>

      {message && (
        <div style={{ color: "green", marginTop: "15px" }}>
          {message}
        </div>
      )}

      {error && (
        <div style={{ color: "red", marginTop: "15px" }}>
          {error}
        </div>
      )}
    </div>
  );
}

export default BulkUploadPage;