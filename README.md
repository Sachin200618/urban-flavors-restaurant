# Urban Flavors — Restaurant & Table Reservation Platform

A full-stack restaurant web application built with **React.js**, **Vite**, **Node.js**, and **Express.js**, featuring dynamic menu filtering, live table-slot availability, persistent reservations, and booking management.

## Features

- **Dynamic Menu Filtering:** Browse dishes across Indian, Asian, Italian, and Drinks categories served from `/api/menu`.
- **Live Table Slot Availability:** Select any date to view real-time remaining table capacity per time slot (`/api/reservations/availability`).
- **Persistent Reservations:** Book tables with instant booking confirmation codes (`UF-XXXXXX`) backed by JSON file persistence.
- **Manage & Cancel Bookings:** Look up reservations by phone number and cancel bookings to free up slots (`DELETE /api/reservations/:id`).

## Tech Stack

- **Frontend:** React 18, Vite, CSS3
- **Backend:** Node.js, Express.js, CORS

## Getting Started

```bash
npm install

# Terminal 1: Start API server (port 3000)
npm run api

# Terminal 2: Start Vite frontend (port 5173)
npm run dev
```

## Author

**Sachin Sharma**  
B.E. Computer Science (2023–2027) | [LinkedIn](https://linkedin.com/in/sachin-ssharma)
