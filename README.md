# Swara Travels — Ticket Booking App

A full-stack travel ticket booking application with separate **Admin** and **User** dashboards.

- **Admin**: view booking stats, search/filter all bookings, cancel or delete any booking.
- **User**: book tickets with a live fare preview, view/edit/cancel their own bookings.

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Backend  | Java, Spring Boot, Spring Security, Spring Data JPA |
| Database | H2 (in-memory) |
| Frontend | React (Vite) |
| API Docs | Swagger / OpenAPI |

## Project Structure

```
SwaraTravelsApp/
├── backend/   # Spring Boot REST API
└── frontend/  # React UI
```

## Running Locally

**Backend** (starts on `http://localhost:8080`):
```bash
cd backend
mvn spring-boot:run
```

**Frontend** (starts on `http://localhost:5173`):
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Run both servers at the same time.

## Demo Credentials

| Role  | Username | Password |
|-------|----------|----------|
| Admin | `admin`  | `admin123` |
| User  | `user`   | `user123` |

New travellers can also self-register from the login screen.

## API Reference

- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- H2 Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:swaratravels`, user: `sa`, no password)

### Key Endpoints

| Method | Endpoint | Description |
|--------|----------|--------------|
| POST | `/api/auth/register` | Create a new user account |
| GET  | `/api/auth/me` | Get current logged-in user info |
| GET  | `/api/bookings/mine` | Get my bookings |
| GET  | `/api/bookings` | Get all bookings (admin only, supports search filters) |
| POST | `/api/bookings` | Create a booking |
| PUT  | `/api/bookings/{id}` | Update a booking |
| PATCH | `/api/bookings/{id}/cancel` | Cancel a booking |
| DELETE | `/api/bookings/{id}` | Delete a booking (admin only) |
| GET  | `/api/admin/stats` | Booking stats (admin only) |
