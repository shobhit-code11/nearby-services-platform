
# 🌍 Nearby Services Platform – Frontend

## 📌 Overview

This is the frontend application for the **Nearby Services Platform**, a scalable geospatial system that allows:

- 🌎 Public users to discover nearby services using map-based search
- 🔐 Admin users to securely manage services
- 📍 Radius-based filtering with distance calculation
- 📦 Bulk upload of services (CSV / JSON)
- ⚡ Paginated admin dashboard

The frontend is built using **React (Vite)** with a modular architecture and JWT-based authentication.

---

# 🏗 Architecture Overview

The frontend follows a layered and modular structure:

```
src/
 ├── api/                # Centralized Axios instance (request/response interceptors)
 ├── context/            # AuthContext for authentication state management
 ├── component/          # Reusable components (MapComponent, ProtectedRoute)
 ├── admin/              # Admin pages (CRUD + Bulk Upload)
 ├── pages/              # Public pages (Login, ServiceDetails)
 ├── layouts/            # Layout wrappers 
 ├── App.jsx             # Route configuration
 ├── main.jsx            # App bootstrap with AuthProvider
```

### 🔹 Key Architectural Decisions

- Centralized API layer (`api.js`)
- JWT attached via Axios request interceptor
- Global 401 handling via Axios response interceptor
- ProtectedRoute for admin-only routes
- AuthContext for centralized authentication state
- Environment-based API configuration

---

# 🔐 Authentication & Security

- JWT-based authentication using backend token endpoint
- Tokens stored in localStorage or sessionStorage (based on "Remember Me")
- Automatic logout on token expiry (401 interceptor)
- Admin routes protected via `ProtectedRoute` wrapper

---

# 🗺 Public Features

✔ Interactive map using Leaflet  
✔ Auto-detect user location  
✔ Nearby search with configurable radius  
✔ Category filtering (hospital, atm, shop, other)  
✔ Distance calculation display  
✔ Click marker → Service Details page  

---

# 🛠 Admin Features

✔ Secure login  
✔ View paginated service list  
✔ Add new service  
✔ Edit existing service  
✔ Delete service  
✔ Bulk upload via CSV or JSON  
✔ Logout  

---

# ⚡ Performance Optimizations

- Pagination to handle large datasets
- Centralized API layer to avoid repeated config
- Global error handling strategy
- Optimized re-renders via modular components

---

# 🌎 Environment Configuration

Create a `.env` file inside the frontend root:

```
VITE_API_URL=http://localhost:8000/api/
```

The API base URL is dynamically loaded using:

```
import.meta.env.VITE_API_URL
```

---

# ▶️ Running the Frontend

Install dependencies:

```
npm install
```

Start development server:

```
npm run dev
```

Application runs at:

```
http://localhost:5173
```

```
Admin Login URL: http://localhost:5173/login
```
---

# 🔗 Backend Integration

This frontend integrates with:

- Django REST Framework API
- JWT Authentication
- PostGIS geospatial queries
- Redis caching layer
- Rate-limited endpoints

---

# 📦 Sample Dataset

A sample CSV file is provided for bulk upload testing:

`sample_services_bulk_upload.csv`

This file can be uploaded via:

Admin → Bulk Upload

---

# 🎯 Production Readiness

✔ Dockerized backend support  
✔ Environment-based configuration  
✔ Layered architecture  
✔ Global API interceptors  
✔ Secure authentication flow  

---

# 📌 Notes

Although built as a SPA using React + Vite, the architecture is modular and can be migrated to Next.js if required.

The focus of this implementation was on:

- Geospatial optimization
- Scalable backend integration
- Secure admin management
- Clean separation of concerns

---

# 👨‍💻 Author

Developed as part of a Senior Full-Stack Developer Assignment.
