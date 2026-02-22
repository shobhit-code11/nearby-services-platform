
# 🌍 Nearby Services Platform – Backend

## 🚀 Overview

This is the backend system for the Nearby Services Platform — a scalable geo-enabled service discovery platform built using:

- Django + Django REST Framework
- GeoDjango + PostGIS
- Redis (Caching + Rate Limiting)
- JWT Authentication (SimpleJWT)
- Dockerized Infrastructure

The platform enables:

- 🌎 Public users to discover nearby services
- 🔐 Secure admin management (CRUD + Bulk Upload)
- 📍 Radius-based geospatial search
- ⚡ Caching and throttling for performance

---

# 🏗 Architecture Overview

### Core Components

- **Database:** PostgreSQL with PostGIS extension
- **Spatial Indexing:** GiST index on location field
- **Caching Layer:** Redis
- **Authentication:** JWT-based using SimpleJWT
- **Rate Limiting:** DRF throttling with Redis backend
- **Containerization:** Docker + Docker Compose

---

# 🐳 Docker Setup (Recommended)

## 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd nearby-services
```

## 2️⃣ Start Services

```bash
docker compose up --build
```

This starts:

- PostGIS Database (Port 5432)
- Redis (Port 6379)
- Django Backend (Port 8000)

---

# 🛠 Initial Backend Setup (IMPORTANT)

After containers are running, execute:

## 3️⃣ Apply Migrations

```bash
docker compose exec backend python manage.py makemigrations
docker compose exec backend python manage.py migrate
```

## 4️⃣ Create Admin User (Required for Login)

```bash
docker compose exec backend python manage.py createsuperuser
```

Example:

```
Username: admin
Password: admin123
```

This admin user can now log in via frontend.

---

# 🌐 Access URLs

Backend Root:

    http://localhost:8000

Swagger Documentation:

    http://localhost:8000/api/docs/

JWT Token Endpoint:

    POST http://localhost:8000/api/token/

---

# 🔐 Authentication Flow

1. Create superuser
2. Login via `/api/token/`
3. Receive access + refresh token
4. Use Bearer token in Authorization header

---

# 📍 API Endpoints

## Public APIs

- `GET /api/services/`
- `GET /api/services/?page=1`
- `GET /api/nearby/?lat=...&lng=...&radius=...`
- `GET /api/services/{id}/`

## Admin APIs (JWT Required)

- `POST /api/services/`
- `PUT /api/services/{id}/`
- `DELETE /api/services/{id}/`
- `POST /api/services/bulk-upload/`

---

# 📦 Bulk Upload Support

Supports:

- CSV files
- JSON files

Expected CSV Format:

```
name,category,latitude,longitude,rating
City Hospital,hospital,19.99,73.78,4.5
```

Sample dataset provided:

- `nashik_services_100_bulk_upload.csv`

---

# ⚡ Performance Optimizations

- Redis caching (5-minute TTL)
- Cache invalidation on create/update/delete
- Per-IP throttling
- Login endpoint rate limiting
- Bulk upload throttling
- Optimized spatial queries using GiST index

---

# 🗄 Database Design

Service Model:

- id
- name
- category
- location (PointField with geography=True)
- rating
- metadata (JSONField)
- created_at

Spatial Query Strategy:

- Uses PostGIS distance lookup
- Annotates computed distance
- Filters by radius
- Orders by nearest

---

# 🧪 Testing

Import Postman collection:

`Nearby_Services_Postman_Collection.json`

Swagger available at:

    /api/docs/

---

# 🔒 Security Considerations

- JWT-based authentication
- Protected admin endpoints
- Rate-limited login
- Rate-limited bulk upload
- Redis-backed throttling

---

# 🏭 Production Readiness

- Fully Dockerized
- Environment-configurable
- Cache invalidation strategy implemented
- Pagination for scalability
- Spatial indexing for performance

---

# 📌 Submission Checklist

✔ Dockerized backend  
✔ PostGIS integration  
✔ Redis caching  
✔ Rate limiting  
✔ JWT authentication  
✔ Bulk upload support  
✔ Swagger documentation  
✔ Postman collection  
✔ Sample dataset  

---

# 👨‍💻 Author

Developed as part of a Senior Full-Stack Developer Assignment.
