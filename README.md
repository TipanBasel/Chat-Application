# Real-Time Chat Application

 full-stack real-time chat application built using the MERN stack with Socket.IO integration.  
This project was developed as part of the internship task for Palm Mind AI.


---


# Features

## Authentication & Authorization
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Password Hashing using bcryptjs

## User Management
- Get All Users
- Get User By ID
- Update User
- Delete User

## Real-Time Chat
- Global Chat Room
- Real-Time Messaging using Socket.IO
- Live User Join Notifications
- Live User Leave Notifications

## Chat History
- Messages stored in MongoDB
- Previous messages fetched on page reload

## Dashboard Stats
- Total Users Count
- Total Chat Messages Count

---

# Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- Socket.IO Client
- React Router DOM

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT Authentication
- bcryptjs

---


---

## ⚙️ Prerequisites

Make sure you have the following installed:

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/suryanshuverma0/MERN-Boilerplate.git
cd MERN-Boilerplate
```


### 2️⃣ Backend Setup
```bash
cd server
npm install
```


Create a .env file inside the server directory:
```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:
```bash
npm run dev
```

Backend runs at:
```bash
http://localhost:5000
```

### 3️⃣ Frontend Setup

Open a new terminal:
```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```bash
http://localhost:5173
```

## 🔗 API Configuration

Ensure the frontend is pointing to the backend API:
```bash
http://localhost:5000/api
```

## 🤝 Contributing

Contributions are welcome!
Fork the repository and submit a pull request.

## 📜 License

This project is open-source and available under the MIT License.

## 👨‍💻 Author

Suryanshu Verma

GitHub: https://github.com/suryanshuverma0

Portfolio: https://suryanshuverma.com.np


---
