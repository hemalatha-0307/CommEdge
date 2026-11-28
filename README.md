# CommEdge

**A peer mentoring platform for building communication skills.**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) ![Flask](https://img.shields.io/badge/Flask-000000?logo=flask&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

## 📖 Overview

Many students know the material but struggle to communicate it in interviews, presentations and professional settings. CommEdge pairs them with mentors who guide them through structured coursework, run one-on-one sessions, and give feedback on fluency and confidence after each session.

The platform has three roles, each with its own dashboard:

- **Admin** manages the platform and its coursework
- **Mentor** guides assigned mentees and evaluates their progress
- **Mentee** follows coursework and completes assigned tasks

## ✨ Features

### Admin

- Platform overview: total mentors, mentees, course progress and pending assignments
- Create and manage coursework across Beginner, Intermediate and Advanced levels

### Mentor

- View assigned mentees
- Schedule mentoring sessions
- Submit session feedback with fluency and confidence scores plus notes

### Mentee

- View assigned tasks with deadlines and status

### Platform

- Role-based login and dashboards
- Landing page with features, learning flow, statistics and FAQ
- Interactive API documentation with Swagger

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Users["👥 Users"]
        A1[Admin]
        A2[Mentor]
        A3[Mentee]
    end

    subgraph FE["💻 Frontend · React + Vite + Tailwind"]
        F1[Landing Page]
        F2[Login / Signup]
        F3[Admin Dashboard]
        F4[Mentor Dashboard]
        F5[Mentee Dashboard]
    end

    subgraph BE["⚙️ Backend · Flask REST API"]
        B1["/api/login"]
        B2["/api/admin/stats<br/>/api/admin/courses"]
        B3["/api/mentor/sessions<br/>/api/mentor/feedback"]
        B4["/api/mentee/tasks"]
        B5["Swagger Docs<br/>/apidocs"]
    end

    subgraph DB["🗄️ Database · SQLite via SQLAlchemy"]
        D1[(Users &<br/>Mentor-Mentee)]
        D2[(Coursework &<br/>Tasks)]
        D3[(Sessions &<br/>Feedback)]
    end

    Users --> F1 --> F2
    F2 -->|role-based redirect| F3 & F4 & F5
    F2 --> B1
    F3 --> B2
    F4 --> B3
    F5 --> B4
    B1 --> D1
    B2 --> D2
    B3 --> D3
    B4 --> D2
```

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Framer Motion, Lucide React |
| Backend | Python, Flask, Flask-SQLAlchemy, Flask-CORS, Flasgger |
| Database | SQLite |

## 📁 Project Structure

```
Peer-peer/
├── backend/
│   ├── app.py             # Flask app and API routes
│   ├── database.py        # Database setup
│   ├── models.py          # Data models
│   ├── seed.py            # Sample data
│   └── requirements.txt
├── src/
│   ├── components/
│   │   ├── dashboard/     # Admin, Mentor and Mentee dashboards
│   │   ├── home/          # Landing page sections
│   │   └── layout/        # Navbar and Footer
│   ├── pages/             # Login and Signup
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🗄️ Data Model

| Model | Purpose | Key fields |
|---|---|---|
| User | Admins, mentors and mentees | name, email, role |
| MentorMentee | Links a mentor to a mentee | mentor_id, mentee_id |
| Coursework | Learning modules | title, description, level |
| Task | Assignments within a course | title, deadline, status |
| Session | Mentoring sessions | mentor_id, mentee_id, date_time, status |
| Feedback | Post-session evaluation | fluency, confidence, notes |

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check that the API is running |
| POST | `/api/login` | Log in with email and role |
| GET | `/api/admin/stats` | Platform statistics |
| GET, POST | `/api/admin/courses` | List or create coursework |
| GET, POST | `/api/mentor/sessions` | List or schedule sessions |
| POST | `/api/mentor/feedback` | Submit session feedback |
| GET | `/api/mentee/tasks` | List assigned tasks |

Full interactive docs are available at `http://localhost:5000/apidocs` once the backend is running.

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and Python 3.9+

**1. Clone the repository**

```bash
git clone https://github.com/hemalatha-0307/Peer-peer.git
cd Peer-peer
```

**2. Start the backend**

```bash
cd backend
pip install -r requirements.txt
python seed.py
python app.py
```

The API runs at `http://localhost:5000`.

**3. Start the frontend** (in a new terminal, from the project root)

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## 👤 Sample Accounts

Running `seed.py` creates these accounts:

| Role | Email |
|---|---|
| Admin | admin@commedge.com |
| Mentor | sarah@commedge.com |
| Mentee | john@student.com |

It also adds three courses: Foundations of English, Business Communication, and Placement Ready: Mock Interviews.

## 🗺️ Roadmap

- Password hashing and token-based authentication
- Live dashboard statistics from the database
- Mentor list and mentee assignment endpoints
- Configurable API URL for deployment
- Progress tracking across coursework
