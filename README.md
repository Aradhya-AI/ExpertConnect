# ExpertConnect

ExpertConnect is a production-ready MERN real-time expert session booking system. It includes expert discovery, expert details, booking creation, booking lookup, MongoDB-backed double-booking prevention, and Socket.io slot updates.

## Folder Structure

```txt
ExpertConnect/
  backend/
    config/
      db.js
    controllers/
      bookingController.js
      expertController.js
    middleware/
      errorMiddleware.js
    models/
      Booking.js
      Expert.js
    routes/
      bookingRoutes.js
      expertRoutes.js
    seed/
      seedExperts.js
    .env
    .env.example
    package.json
    server.js
  frontend/
    src/
      components/
        ErrorState.jsx
        ExpertCard.jsx
        LoadingState.jsx
        Navbar.jsx
        Pagination.jsx
        SlotPicker.jsx
      pages/
        BookingPage.jsx
        ExpertDetailPage.jsx
        ExpertListPage.jsx
        MyBookingsPage.jsx
      services/
        api.js
      socket/
        socket.js
      utils/
        slots.js
      App.jsx
      index.css
      main.jsx
    .env
    .env.example
    index.html
    package.json
    postcss.config.js
    tailwind.config.js
    vite.config.js
  README.md
```

## Tech Stack

Frontend:

- React.js with Vite
- React Router DOM
- Axios
- Socket.io-client
- Tailwind CSS

Backend:

- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.io
- dotenv
- cors

## Backend Environment

`backend/.env`

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expertconnect
CLIENT_URL=http://localhost:5173
```

## Frontend Environment

`frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## Setup

1. Start MongoDB locally.
2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Seed experts:

```bash
npm run seed
```

4. Start the backend:

```bash
npm run dev
```

5. Install frontend dependencies in a second terminal:

```bash
cd frontend
npm install
```

6. Start the frontend:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## API Endpoints

### `GET /api/experts`

Returns paginated experts.

Query parameters:

- `page`
- `limit`
- `category`
- `search`

Example:

```http
GET /api/experts?page=1&limit=6&category=Software%20Architecture&search=priya
```

### `GET /api/experts/:id`

Returns one expert and the booked slots for that expert.

### `POST /api/bookings`

Creates a booking and emits a `slotBooked` Socket.io event.

Body:

```json
{
  "expertId": "EXPERT_ID",
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "phone": "+1 555 0100",
  "date": "2026-05-11",
  "timeSlot": "09:00 AM",
  "notes": "I want help preparing for a leadership interview."
}
```

### `PATCH /api/bookings/:id/status`

Updates booking status.

Body:

```json
{
  "status": "Confirmed"
}
```

Allowed statuses:

- `Pending`
- `Confirmed`
- `Completed`

### `GET /api/bookings?email=`

Returns bookings for the supplied email address.

Example:

```http
GET /api/bookings?email=alex@example.com
```

## Double Booking Protection

The booking schema uses a MongoDB compound unique index:

```js
bookingSchema.index({ expertId: 1, date: 1, timeSlot: 1 }, { unique: true });
```

This prevents the same expert, date, and time slot from being booked twice, including concurrent requests. Duplicate key errors return HTTP `409`.

## Real-Time Updates

When a booking is created, the backend emits:

```js
slotBooked
```

Payload:

```json
{
  "bookingId": "BOOKING_ID",
  "expertId": "EXPERT_ID",
  "date": "2026-05-11",
  "timeSlot": "09:00 AM"
}
```

The expert detail and booking screens listen for this event and disable the booked slot immediately.

## Validation and Errors

The backend validates required booking fields, email format, phone format, date format, booking status, valid expert IDs, and whether the selected slot exists on the expert. Errors return meaningful HTTP status codes and JSON messages.

The frontend validates booking input before submission and displays backend validation errors when returned.
