<div align="center">

# 🎬 BookMyShow

### Pick a movie. Pick your seats. Roll the credits.

A full-stack movie ticket booking platform with a dark, cinematic UI, secure JWT login, and separate experiences for audiences and admins.

![Angular](https://img.shields.io/badge/Angular-16-e50914?style=for-the-badge&logo=angular&logoColor=white&labelColor=141414)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.0.1-e50914?style=for-the-badge&logo=springboot&logoColor=white&labelColor=141414)
![MySQL](https://img.shields.io/badge/MySQL-8-e50914?style=for-the-badge&logo=mysql&logoColor=white&labelColor=141414)
![JWT](https://img.shields.io/badge/Auth-JWT-e50914?style=for-the-badge&logo=jsonwebtokens&logoColor=white&labelColor=141414)

</div>

---

## 🍿 About

BookMyShow lets viewers browse what is playing, book seats, and track the status of every booking, while admins manage the movie catalogue and approve or reject bookings. The frontend is an Angular single page app with a black and red cinema theme. The backend is a Spring Boot REST API secured with role based JWT authentication and backed by MySQL.

## ✨ Features

**For viewers**
- Register and log in with email and password
- Browse every movie with genre, duration, price and seats left
- Book any number of seats, with the total cost worked out automatically
- See all of your bookings and their status (Pending, Approved, Rejected)
- Cancel a booking you no longer want

**For admins**
- Add, edit and delete movies
- See every booking made by every user
- Approve or reject bookings

**Under the hood**
- Stateless JWT authentication with `USER` and `ADMIN` roles
- Route guards on the frontend and role rules on the backend
- Booking is blocked when you ask for more seats than are left
- Clear error responses from a global exception handler

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 16, TypeScript, RxJS, HTTP interceptor, route guards |
| Backend | Spring Boot 3.0.1, Spring Security, Spring Data JPA, Lombok |
| Auth | JSON Web Tokens (jjwt) |
| Database | MySQL |
| Build | Maven, Angular CLI |

## 🗂️ Project Structure

```
.
├── angularapp/                 # Angular frontend
│   └── src/app/
│       ├── components/         # Pages: login, signup, movies, bookings, admin screens
│       ├── models/             # User, Movie, Booking, Login
│       └── services/           # API services and the auth interceptor
└── springapp/                  # Spring Boot backend
    └── src/main/java/com/examly/springapp/
        ├── configuration/      # Security and CORS
        ├── controller/         # REST endpoints
        ├── dto/                # Login request and response
        ├── entity/             # User, Movie, Booking
        ├── exception/          # Custom exceptions and global handler
        ├── repository/         # JPA repositories
        ├── service/            # Business logic
        └── util/               # JWT utility and filter, user details
```

## 🔌 API

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/user/register` | Public |
| POST | `/api/user/login` | Public |
| GET | `/api/user` | Admin |
| GET | `/api/movie` | Logged in |
| GET | `/api/movie/{movieId}` | Logged in |
| POST | `/api/movie` | Admin |
| PUT | `/api/movie/{movieId}` | Admin |
| DELETE | `/api/movie/{movieId}` | Admin |
| GET | `/api/booking` | Admin |
| PUT | `/api/booking/{bookingId}` | Admin |
| POST | `/api/booking` | User |
| GET | `/api/booking/user/{userId}` | Logged in |
| DELETE | `/api/booking/{bookingId}` | User |

## 🚀 Getting Started

### Prerequisites
- Java 17 or later
- Maven
- Node.js 20 and npm
- MySQL running on port `3306`

### 1. Database
The app creates the `appdb` database for you. Check the credentials in `springapp/src/main/resources/application.properties` and change them if your MySQL user is different.

### 2. Backend
```bash
cd springapp
mvn spring-boot:run
```
The API starts on **http://localhost:8080**.

### 3. Frontend
```bash
cd angularapp
npm install
npm start
```
The app opens on **http://localhost:4200**.

### 4. Try it out
1. Sign up as a user and log in
2. Browse the movies and book some seats
3. Sign up as an admin to add movies and approve bookings

## 🎨 Look and Feel

Deep black `#141414` background, signature red `#e50914` accents, bold condensed titles in Anton, and a sliding split card for login and registration.

---

<div align="center">

Built by [Siddhesh](https://github.com/Siddhesh672004)

</div>
