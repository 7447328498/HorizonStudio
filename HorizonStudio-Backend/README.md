# 🏗️ HorizonStudio — Full Stack
## React + Spring Boot + MySQL + Cloudinary

---

## 📁 Project Structure

```
/
├── HorizonStudio/           ← React Frontend (Vite)
│   ├── src/
│   │   ├── api/             ← All API service calls
│   │   │   ├── axiosConfig.js     (base URL + JWT interceptor)
│   │   │   ├── authApi.js         (login / logout / verify)
│   │   │   ├── projectApi.js      (CRUD + image upload)
│   │   │   ├── inquiryApi.js      (submit / list / mark-contacted)
│   │   │   ├── otherApis.js       (service, testimonial, gallery, blog, config, dashboard)
│   │   │   └── index.js           (central export)
│   │   ├── hooks/
│   │   │   └── useApi.js          (useApi + useFetch custom hooks)
│   │   ├── admin/           ← Admin CMS (all API-connected)
│   │   ├── pages/           ← Public site sections
│   │   ├── components/      ← Navbar, Footer, Modal, StarRating
│   │   ├── data/            ← initialData.js (seed / fallback)
│   │   └── styles/          ← global.css + admin.css
│   ├── .env                 ← VITE_API_URL=http://localhost:8080/api
│   └── package.json         ← includes axios
│
└── HorizonStudio-Backend/   ← Spring Boot Backend
    ├── pom.xml
    └── src/main/java/com/horizonstudio/
        ├── HorizonStudioApplication.java
        ├── model/           ← JPA Entities
        │   ├── Project.java
        │   ├── Service.java
        │   ├── Inquiry.java
        │   ├── Testimonial.java
        │   ├── GalleryItem.java
        │   ├── Blog.java
        │   └── SiteConfig.java    (key-value store for hero/about/contact)
        ├── dto/             ← Request/Response objects
        │   ├── AuthDTO.java
        │   ├── ProjectDTO.java
        │   ├── InquiryDTO.java
        │   └── ApiResponse.java   (generic wrapper)
        ├── repository/      ← Spring Data JPA repositories
        ├── service/         ← Business logic
        │   ├── ProjectService.java
        │   ├── InquiryService.java
        │   ├── EmailService.java       (async email notifications)
        │   ├── CloudinaryService.java  (image upload/delete)
        │   └── OtherServices.java      (service,testimonial,gallery,blog,config)
        ├── controller/      ← REST endpoints
        │   ├── AuthController.java
        │   ├── ProjectController.java
        │   ├── InquiryController.java
        │   ├── DashboardController.java
        │   └── OtherControllers.java
        ├── config/          ← Security, JWT, CORS, Async, DataSeeder
        └── exception/       ← GlobalExceptionHandler, ResourceNotFoundException
```

---

## 🚀 Quick Start

### 1. MySQL Database Setup

```sql
CREATE DATABASE horizonstudio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'hsuser'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON horizonstudio.* TO 'hsuser'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Backend Setup (Spring Boot)

```bash
cd HorizonStudio-Backend

# Edit src/main/resources/application.properties:
# spring.datasource.password=your_mysql_password
# cloudinary.*   (from cloudinary.com dashboard)
# spring.mail.*  (Gmail App Password)

mvn spring-boot:run
# → Starts at http://localhost:8080
# → Tables auto-created by Hibernate (ddl-auto=update)
# → Default config seeded into site_config table
```

### 3. Frontend Setup (React)

```bash
cd HorizonStudio

# .env already set to:
# VITE_API_URL=http://localhost:8080/api

npm install      # installs React + Vite + axios
npm run dev      # → http://localhost:5173
```

### 4. Admin Login

Click **"Admin"** in the top navigation.

| Username | Password     |
|----------|--------------|
| `admin`  | `horizon2024`|

JWT token stored in `localStorage` — session persists on page refresh.

---

## 🔌 API Reference

### Base URL
```
http://localhost:8080/api
```

### Authentication

| Method | Endpoint         | Auth   | Description        |
|--------|-----------------|--------|--------------------|
| POST   | `/auth/login`   | Public | Returns JWT token  |
| GET    | `/auth/me`      | Admin  | Verify token       |

**Login Request:**
```json
POST /api/auth/login
{ "username": "admin", "password": "horizon2024" }
```
**Login Response:**
```json
{ "success": true, "data": { "token": "eyJ...", "username": "admin" } }
```

All admin endpoints require:
```
Authorization: Bearer <token>
```

---

### Projects

| Method | Endpoint                         | Auth   |
|--------|----------------------------------|--------|
| GET    | `/projects`                      | Public |
| GET    | `/projects?category=Residential` | Public |
| GET    | `/projects/{id}`                 | Public |
| POST   | `/projects`                      | Admin  |
| PUT    | `/projects/{id}`                 | Admin  |
| DELETE | `/projects/{id}`                 | Admin  |
| POST   | `/projects/{id}/upload-image`    | Admin  |

---

### Inquiries

| Method | Endpoint                          | Auth   |
|--------|-----------------------------------|--------|
| POST   | `/inquiries`                      | Public |
| GET    | `/inquiries`                      | Admin  |
| GET    | `/inquiries/stats`                | Admin  |
| PATCH  | `/inquiries/{id}/mark-contacted`  | Admin  |
| DELETE | `/inquiries/{id}`                 | Admin  |

---

### Services / Testimonials / Gallery / Blogs

| Method | Endpoint             | Auth   |
|--------|---------------------|--------|
| GET    | `/{resource}`        | Public |
| POST   | `/{resource}`        | Admin  |
| PUT    | `/{resource}/{id}`   | Admin  |
| DELETE | `/{resource}/{id}`   | Admin  |

Where `{resource}` = `services`, `testimonials`, `gallery`, `blogs`

Gallery also supports:
```
POST /gallery/upload   (multipart/form-data with file + caption)
```

---

### Site Config (hero, about, contact)

| Method | Endpoint       | Auth   |
|--------|---------------|--------|
| GET    | `/config`     | Public |
| PUT    | `/config`     | Admin  |

**Config keys:**
```
hero_title, hero_subtitle, hero_tagline
about_founder, about_founderRole, about_story, about_vision, about_mission
contact_phone, contact_email, contact_address, contact_mapLink
```

---

### Dashboard

```
GET /dashboard/stats    → Admin only
```
Returns: `totalProjects, ongoingProjects, completedProjects, totalInquiries, newInquiries, totalBlogs, totalTestimonials, totalGalleryItems`

---

## ⚙️ Configuration

### application.properties (key settings)

```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/horizonstudio
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

# JWT — change this to a long random string in production!
app.jwt.secret=HorizonStudioSecretKey2024...
app.jwt.expiration-ms=86400000   # 24 hours

# Admin credentials
app.admin.username=admin
app.admin.password=horizon2024

# Cloudinary (sign up free at cloudinary.com)
cloudinary.cloud-name=your_cloud_name
cloudinary.api-key=your_api_key
cloudinary.api-secret=your_api_secret

# Gmail SMTP (use App Password, not your Gmail password)
spring.mail.username=your@gmail.com
spring.mail.password=abcd efgh ijkl mnop
app.admin.email=admin@yoursite.com
```

### Getting Gmail App Password
1. Google Account → Security → 2-Step Verification (enable)
2. Security → App Passwords → Select app: Mail → Generate
3. Use the 16-character password in `spring.mail.password`

### Getting Cloudinary Credentials
1. Sign up free at cloudinary.com
2. Dashboard → API Keys → Copy cloud_name, api_key, api_secret

---

## 🌐 Production Deployment

### Backend (Railway / Render / AWS)

```bash
mvn clean package -DskipTests
java -jar target/horizonstudio-backend-1.0.0.jar \
  --spring.profiles.active=prod \
  --DB_URL=jdbc:mysql://... \
  --JWT_SECRET=... \
  --ADMIN_USERNAME=admin \
  --ADMIN_PASSWORD=YourSecurePassword123
```

### Frontend (Vercel / Netlify)

```bash
# Set environment variable in hosting dashboard:
VITE_API_URL=https://api.yourdomain.com/api

npm run build
# Deploy /dist folder
```

---

## 🔒 Security Notes

1. **Change default admin password** before going live
2. **Use a strong JWT secret** (min 256-bit random string)
3. **HTTPS only** in production — never expose HTTP
4. **CORS** — set `app.cors.allowed-origins` to your exact frontend domain
5. **Rate limiting** — add Spring's `bucket4j` library for production

---

## 📞 Contact (PEES)

- **Phone:** 8010790030
- **Email:** projectexpertenggserv@gmail.com
- **Address:** Ground Floor, Annachi Krupa Niwas, Bholenath Chowk, Kondhwa BK, Pune 411048
