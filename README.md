<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:141414,100:e50914&height=200&section=header&text=BookMyShow&fontSize=70&fontColor=ffffff&fontAlign=50&fontAlignY=38&desc=Movie%20Ticket%20Booking%20Platform&descAlignY=58&descSize=18" width="100%"/>

**Browse movies, book seats, and track every ticket.**
**Admins run the show. Users enjoy it.**

<p>
<img src="https://img.shields.io/badge/Angular-16-DD0031?style=flat-square&logo=angular&logoColor=white"/>
<img src="https://img.shields.io/badge/Spring_Boot-3.0.1-6DB33F?style=flat-square&logo=springboot&logoColor=white"/>
<img src="https://img.shields.io/badge/Spring_Security-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white"/>
<img src="https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square&logo=mysql&logoColor=white"/>
<img src="https://img.shields.io/badge/Java-17-ED8B00?style=flat-square&logo=openjdk&logoColor=white"/>
<img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
</p>

[Overview](#-overview) •
[Architecture](#-architecture) •
[How It Works](#-how-it-works) •
[Data Model](#-data-model) •
[API](#-api-reference) •
[Run Locally](#-run-locally)

</div>

---

## 🎬 Overview

BookMyShow is a full-stack movie ticket booking app with **two roles**:

| 🍿 User | 🎟️ Admin |
|---|---|
| Sign up and log in | Add, edit and delete movies |
| Browse movies with genre, duration, price and seats left | See every booking from every user |
| Book seats and see the total price instantly | **Approve** or **reject** pending bookings |
| Track bookings: `PENDING` → `APPROVED` / `REJECTED` | Rejected bookings release their seats automatically |
| Cancel a booking and get the seats back | |

The UI uses a dark cinema theme (`#141414` black with `#e50914` red). Titles are set in Anton, and login and signup share a sliding split card.

---

## 🏗 Architecture

```mermaid
flowchart LR
    subgraph Client["🖥 Angular 16 SPA"]
        C[Components] --> S[Services]
        S --> I[Auth Interceptor<br/>adds Bearer token]
        G[Auth Guard] -.protects routes.-> C
    end

    subgraph Server["☕ Spring Boot 3 API"]
        F[JWT Filter] --> SC[Security Config<br/>role rules]
        SC --> CT[Controllers]
        CT --> SV[Services<br/>business rules]
        SV --> R[JPA Repositories]
        EH[Global Exception<br/>Handler] -.-> CT
    end

    I -- HTTP + JSON --> F
    R --> DB[(MySQL<br/>appdb)]
```

**Backend layers:** `Controller → Service → Repository → Entity`. Controllers only handle HTTP. All the rules (seat checks, status changes, cost) live in the service layer.

---

## 🔄 How It Works

### 🔐 Login and JWT authentication

```mermaid
sequenceDiagram
    actor U as User
    participant A as Angular
    participant S as Spring Security
    participant DB as MySQL

    U->>A: Enter email + password
    A->>S: POST /api/user/login
    S->>DB: Load user by email
    S->>S: BCrypt password check
    S-->>A: { userId, username, userRole, jwtToken }
    A->>A: Save token, route by role
    Note over A,S: Every later request
    A->>S: Authorization: Bearer <token>
    S->>S: JWT filter validates signature + expiry
    S->>S: hasRole('ADMIN' / 'USER') check
    S-->>A: 200 OK, or 401 / 403
```

- Passwords are stored as **BCrypt** hashes, never as plain text.
- Sessions are **stateless**: the server keeps no session, and each request carries a signed **HS256** token.
- Access is checked **twice**: the Angular route guard decides which pages a user can open, and the Spring `hasRole` rules guard each endpoint.

### 🎟 Booking lifecycle

```mermaid
stateDiagram-v2
    [*] --> PENDING: User books seats<br/>(seats reserved)
    PENDING --> APPROVED: Admin approves
    PENDING --> REJECTED: Admin rejects<br/>(seats released)
    PENDING --> [*]: User cancels<br/>(seats released)
    APPROVED --> [*]: User cancels<br/>(seats released)
    REJECTED --> [*]: User removes
```

**What the booking service guarantees:**
- ✅ The seat count must be at least **1** and can't be more than the **available seats**.
- ✅ The seat update and the booking save run in **one `@Transactional` unit**, so either both happen or neither does.
- ✅ `totalCost = seatCount × price` is worked out **on the server**, so the client can't change the price.
- ✅ Only a `PENDING` booking can be approved or rejected.
- ✅ Seats are never released twice. A rejected booking has already returned its seats.

---

## 🗃 Data Model

```mermaid
erDiagram
    USER ||--o{ BOOKING : makes
    MOVIE ||--o{ BOOKING : "is booked in"

    USER {
        int userId PK
        string email
        string password "BCrypt hash"
        string username
        string mobileNumber
        string userRole "ADMIN | USER"
    }
    MOVIE {
        long movieId PK
        string title
        int duration
        string genre
        int price
        int availableSeats
    }
    BOOKING {
        long bookingId PK
        int seatCount
        double totalCost
        string status "PENDING | APPROVED | REJECTED"
        string bookingDate
        long movieId FK
        int userId FK
    }
```

---

## 📡 API Reference

<details open>
<summary><b>👤 Users</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/user/register` | 🌐 Public | Create an account |
| `POST` | `/api/user/login` | 🌐 Public | Log in and get a JWT |
| `GET` | `/api/user` | 🛡 Admin | List all users |
</details>

<details open>
<summary><b>🎬 Movies</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/movie` | 🔑 Logged in | List all movies |
| `GET` | `/api/movie/{id}` | 🔑 Logged in | Get one movie |
| `POST` | `/api/movie` | 🛡 Admin | Add a movie |
| `PUT` | `/api/movie/{id}` | 🛡 Admin | Update a movie |
| `DELETE` | `/api/movie/{id}` | 🛡 Admin | Delete a movie |
</details>

<details open>
<summary><b>🎟 Bookings</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/booking` | 👤 User | Book seats |
| `GET` | `/api/booking/user/{userId}` | 🔑 Logged in | My bookings |
| `DELETE` | `/api/booking/{id}` | 👤 User | Cancel a booking |
| `GET` | `/api/booking` | 🛡 Admin | All bookings |
| `PUT` | `/api/booking/{id}` | 🛡 Admin | Approve / reject |
</details>

**Errors** come back as clean JSON from a global exception handler, for example `MovieNotFoundException` → `404` and `InsufficientSeatCountException` → `400`.

---

## 🧭 Frontend Routes

| Route | Page | Guarded |
|---|---|:-:|
| `/` | Home | |
| `/login`, `/signup` | Sliding login / signup card | |
| `/user/view/Movies` | Movie list | 🔒 |
| `/user/bookMovie/:movieId` | Booking form | 🔒 |
| `/user/view/Mybookings` | My bookings | 🔒 |
| `/admin/view/Movies` | Manage movies | 🔒 |
| `/admin/add/newMovies`, `/admin/edit/Movie/:id` | Add / edit movie | 🔒 |
| `/admin/view/AllBookings` | Approve / reject bookings | 🔒 |
| `**` | Error page | |

---

## 📁 Project Structure

```
Book-MyShow
├── springapp/                         ☕ Spring Boot backend
│   └── src/main/java/com/examly/springapp/
│       ├── configuration/             SecurityConfig, CorsConfig
│       ├── controller/                User, Movie, Booking REST controllers
│       ├── dto/                       Login request / response
│       ├── entity/                    User, Movie, Booking (JPA + Lombok)
│       ├── exception/                 Custom exceptions + global handler
│       ├── repository/                Spring Data JPA repositories
│       ├── service/                   Interfaces + implementations
│       └── util/                      JwtUtility, JwtAuthenticationFilter, UserPrinciple
│
└── angularapp/                        🅰️ Angular frontend
    └── src/app/
        ├── components/                13 components: navbars, auth, user & admin screens
        ├── models/                    User, Movie, Booking, Login
        └── services/                  auth, movie, booking + HTTP interceptor
```

---

## 🚀 Run Locally

**Prerequisites:** Java 17+, Maven, Node.js 20, and MySQL running on `3306`.

```bash
# 1. Backend: creates the "appdb" database automatically
cd springapp
mvn spring-boot:run              # → http://localhost:8080

# 2. Frontend
cd angularapp
npm install
npm start                        # → http://localhost:4200
```

> Set your MySQL username and password in `springapp/src/main/resources/application.properties`.
> The backend URL for the frontend is set in `angularapp/src/environments/environment.ts`.

**Quick tour:** Sign up as an **Admin** → add a few movies → sign up as a **User** → book seats → switch back to Admin → approve or reject the booking → check its status as the User.

---

## 🛠 Tech Stack

| | |
|---|---|
| **Frontend** | Angular 16 · TypeScript · RxJS · Template-driven forms · HTTP Interceptor · Route Guards |
| **Backend** | Spring Boot 3.0.1 · Spring Web · Spring Data JPA · Hibernate · Lombok |
| **Security** | Spring Security · JWT (jjwt, HS256) · BCrypt · Role-based access |
| **Database** | MySQL 8 |
| **Tooling** | Maven · Angular CLI · npm |

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:e50914,100:141414&height=100&section=footer" width="100%"/>

Made with ❤️ and lots of 🍿 by **[Siddhesh](https://github.com/Siddhesh672004)**

</div>
