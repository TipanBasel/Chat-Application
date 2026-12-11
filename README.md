# Real-Time Chat Application

A full-stack real-time chat application built with the MERN stack and Socket.IO.
This project was developed as part of the internship task for Palm Mind AI.

---

## Features

### Authentication & Authorization
- User registration and login
- Passwords hashed with bcryptjs
- JWT authentication for REST routes **and** Socket.IO connections
- Role-based access (`user` / `admin`)
- Users can only update or delete **their own** account; admins can manage any account
- Only admins can change a user's role

### User Management (CRUD)
- Create: register a new user
- Read: list all users, get a user by ID
- Update: update your name, email or password
- Delete: delete your account

### Real-Time Chat
- Global chat room powered by Socket.IO
- Live "user joined" and "user left" notifications
- The sender's identity comes from the verified JWT, so it can't be spoofed by the client

### Chat History
- Every message is stored in MongoDB
- Previous messages load when the page opens

### Dashboard Stats
- Total users count
- Total chat messages count (updates live)

---

## Tech Stack

**Frontend:** React (Vite), Tailwind CSS, Axios, Socket.IO Client, React Router DOM

**Backend:** Node.js, Express, MongoDB, Mongoose, Socket.IO, JSON Web Token, bcryptjs

---

## Project Structure

```
.
├── client/            # React frontend
│   ├── src/
│   │   ├── api/         # Axios instance
│   │   ├── components/  # Chatbox, MessageList, StatsCard
│   │   └── pages/       # Login, Register, Chat
│   └── .env.example
└── server/            # Express + Socket.IO backend
    ├── src/
    │   ├── config/      # MongoDB connection
    │   ├── controllers/ # auth, user, chat
    │   ├── middleware/  # protect, authorizeSelfOrAdmin, authorizeRoles
    │   ├── models/      # User, Message
    │   ├── routes/
    │   └── server.js    # HTTP + Socket.IO entry point
    └── .env.example
```

---

## Prerequisites

- Node.js v18 or higher
- MongoDB (local or MongoDB Atlas)
- Git

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/suryanshuverma0/Real-Time-Chat-Application-.git
cd Real-Time-Chat-Application-
```

### 2. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

| Variable     | Description                                              |
|--------------|----------------------------------------------------------|
| `PORT`       | Port the API and Socket.IO server listen on              |
| `MONGO_URI`  | MongoDB connection string                                |
| `JWT_SECRET` | Secret used to sign JWTs (**required**, use a long random string) |
| `CLIENT_URL` | Frontend origin allowed by CORS                          |

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Frontend setup

Open a new terminal:

```bash
cd client
npm install
cp .env.example .env
```

`client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

### 4. Making an admin (optional)

New users get the `user` role. To make an admin, set the role directly in MongoDB:

```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

---

## API Endpoints

All routes except register and login need an `Authorization: Bearer <token>` header.

| Method | Endpoint              | Access              | Description              |
|--------|-----------------------|---------------------|--------------------------|
| POST   | `/api/auth/register`  | Public              | Register a new user      |
| POST   | `/api/auth/login`     | Public              | Log in and get a JWT     |
| GET    | `/api/users`          | Authenticated       | List all users           |
| GET    | `/api/users/:id`      | Authenticated       | Get a user by ID         |
| PUT    | `/api/users/:id`      | Account owner/admin | Update a user            |
| DELETE | `/api/users/:id`      | Account owner/admin | Delete a user            |
| GET    | `/api/chat/messages`  | Authenticated       | Get chat history         |
| GET    | `/api/chat/stats`     | Authenticated       | Total users and chats    |
| GET    | `/api/health`         | Public              | Health check             |

## Socket.IO Events

The client connects with `io(VITE_SOCKET_URL, { auth: { token } })`. Connections without a valid token are rejected.

| Event             | Direction        | Payload                     |
|-------------------|------------------|-----------------------------|
| `send_message`    | client → server  | `{ message }`               |
| `receive_message` | server → clients | saved message document      |
| `user_joined`     | server → clients | `{ message }`               |
| `user_left`       | server → clients | `{ message }`               |

---

## Author

Suryanshu Verma

- GitHub: https://github.com/suryanshuverma0
- Portfolio: https://suryanshuverma.com.np
