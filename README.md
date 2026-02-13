# Student Article Analytics Platform

A full-stack MERN application where **Teachers can create articles** and **track student reading analytics**, and **Students can read articles**.  
The platform provides visual insights using charts.

---

## 🚀 Features

### 👨‍🏫 Teacher
- Create and manage articles
- View analytics dashboard
  - Views per article
  - Category distribution
  - Daily reading trend (line chart)

### 👩‍🎓 Student
- Register & login
- Read articles
- Reading activity is tracked automatically

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Chart.js + react-chartjs-2
- React Router
- Axios

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT Authentication
- bcrypt
- Multer

---

## 📊 Analytics Tracked
- Total views per article
- Views grouped by category
- Daily reading trends

---

## 📂 Project Structure

```txt
student-article-platform/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── server.js
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── pages/
│   ├── components/
│   └── main.jsx
│
└── README.md

cd backend
npm install
npm run dev

cd frontend
npm install
npm run dev

Frontend runs on: http://localhost:5173
Backend runs on: http://localhost:5000