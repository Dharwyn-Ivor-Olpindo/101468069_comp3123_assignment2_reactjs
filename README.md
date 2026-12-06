# COMP 3123 Assignment 2 — MERN Employee Management Application

A full-stack MERN (MongoDB, Express.js, React with Vite, Node.js) employee management application featuring JWT authentication, per-user employee ownership, backend search/filtering, profile picture uploads, security middleware, logging, health checks, and Docker Compose orchestration.

---

## Project Overview & Architecture

### Purpose & Tech Stack
* **Frontend:** React (built with Vite), `react-router-dom`, Axios, and custom/UI styling.
* **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), password hashing (`bcryptjs` / `bcrypt`), Helmet, `express-rate-limit`, input validation, `multer`, `cors`, and local logging.
* **Database & Tooling:** MongoDB (`comp3123_assignment2`), Mongo Express, Docker & Docker Compose, and Postman.

### Project Structure
```text
101468069_comp3123_assignment2_reactjs/
├── docker-compose.yml
├── README.md
├── .gitignore
├── postman/                  # Exported Postman collection (or root JSON file)
├── backend/
│   ├── Dockerfile
│   ├── .env.example
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── utils/
│   ├── uploads/
│   └── logs/
└── frontend/
    ├── Dockerfile
    ├── .env.example
    └── src/
        ├── api/
        ├── components/
        ├── context/
        └── pages/