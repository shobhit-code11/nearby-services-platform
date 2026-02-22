import { Routes, Route } from "react-router-dom";
import MapComponent from "./component/MapComponent";
import ServiceDetails from "./pages/ServiceDetails";
import LoginPage from "./pages/LoginPage";
// Admin pages
import ServiceListPage from "./admin/ServiceListPage";
import AddServicePage from "./admin/AddServicePage";
import ProtectedRoute from "./component/ProtectedRoute";
import EditServicePage from "./admin/EditServicePage";
import BulkUploadPage from "./admin/BulkUploadPage";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<MapComponent />} />
      <Route path="/service/:id" element={<ServiceDetails />} />
      <Route path="/login" element={<LoginPage />} />
      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <ServiceListPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/add"
        element={
          <ProtectedRoute>
            <AddServicePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/edit/:id"
        element={
          <ProtectedRoute>
            <EditServicePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/upload"
        element={
          <ProtectedRoute>
            <BulkUploadPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
