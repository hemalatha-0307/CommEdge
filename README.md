# CommEdge

**A peer mentoring platform for building communication skills.**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) ![Flask](https://img.shields.io/badge/Flask-000000?logo=flask&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

## 📸 Screenshots

| Landing page | Admin dashboard |
|---|---|
| ![Landing page](docs/screenshots/1_landing_top.png) | ![Admin dashboard](docs/screenshots/4_admin_dashboard.png) |
| **Mentor dashboard** | **Mentee dashboard** |
| ![Mentor dashboard](docs/screenshots/5_mentor_dashboard.png) | ![Mentee dashboard](docs/screenshots/6_mentee_dashboard.png) |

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
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Inter, Arial, sans-serif","fontSize":"18px","primaryTextColor":"#0f172a","lineColor":"#9ca3af","edgeLabelBackground":"#ffffff"},"flowchart":{"curve":"basis","nodeSpacing":18,"rankSpacing":38,"padding":10,"diagramPadding":4,"subGraphTitleMargin":{"top":6,"bottom":8}}}}%%
flowchart LR
    subgraph USERS["#nbsp;#nbsp;#nbsp;👥 Users#nbsp;#nbsp;#nbsp;"]
        direction TB
        A1["👤 Admin"]:::user
        A2["👤 Mentor"]:::user
        A3["👤 Mentee"]:::user
    end

    subgraph FE["#nbsp;#nbsp;#nbsp;💻 Frontend#nbsp;#nbsp;#nbsp;"]
        direction TB
        F1["🌐 Landing<br/>Page"]:::fe
        F2["🔐 Login /<br/>Signup"]:::fe
        F3["📊 Admin<br/>Dashboard"]:::dash
        F4["📊 Mentor<br/>Dashboard"]:::dash
        F5["📊 Mentee<br/>Dashboard"]:::dash
    end

    subgraph BE["#nbsp;#nbsp;#nbsp;⚙️ Backend#nbsp;#nbsp;#nbsp;"]
        direction TB
        B1["POST<br/>/api/login"]:::be
        B2["/api/admin/*"]:::be
        B3["/api/mentor/*"]:::be
        B4["/api/mentee/tasks"]:::be
        B5["📘 Swagger Docs<br/>/apidocs"]:::docs
    end

    subgraph DB["#nbsp;#nbsp;#nbsp;🗄️ Database#nbsp;#nbsp;#nbsp;"]
        direction TB
        D1[("users")]:::db
        D2[("coursework<br/>tasks")]:::db
        D3[("sessions<br/>feedback")]:::db
    end

    A1 --> F1
    A2 --> F1
    A3 --> F1
    F1 --> F2
    F2 -- admin role --> F3
    F2 -- mentor role --> F4
    F2 -- mentee role --> F5
    F2 --> B1
    F3 --> B2
    F4 --> B3
    F5 --> B4
    B1 --> D1
    B2 --> D2
    B3 --> D3
    B4 --> D2

    classDef user fill:#ffffff,stroke:#c084fc,stroke-width:2.2px,color:#581c87,rx:16,ry:16
    classDef fe fill:#ffffff,stroke:#60a5fa,stroke-width:2.2px,color:#1e3a8a,rx:16,ry:16
    classDef dash fill:#ffffff,stroke:#818cf8,stroke-width:2.2px,color:#312e81,rx:16,ry:16
    classDef be fill:#ffffff,stroke:#34d399,stroke-width:2.2px,color:#064e3b,rx:16,ry:16
    classDef docs fill:#ffffff,stroke:#34d399,stroke-width:2px,stroke-dasharray:6 4,color:#065f46,rx:16,ry:16
    classDef db fill:#ffffff,stroke:#fbbf24,stroke-width:2.2px,color:#78350f
    style USERS fill:#f3e8ff,stroke:#e9d5ff,stroke-width:1px,rx:20,ry:20
    style FE fill:#dbeafe,stroke:#bfdbfe,stroke-width:1px,rx:20,ry:20
    style BE fill:#d1fae5,stroke:#a7f3d0,stroke-width:1px,rx:20,ry:20
    style DB fill:#fef3c7,stroke:#fde68a,stroke-width:1px,rx:20,ry:20
    linkStyle 0,1,2 stroke:#c084fc,stroke-width:2.2px
    linkStyle 3,4,5,6 stroke:#60a5fa,stroke-width:2.2px
    linkStyle 7,8,9,10 stroke:#34d399,stroke-width:2.2px
    linkStyle 11,12,13,14 stroke:#fbbf24,stroke-width:2.2px
```

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Framer Motion, Lucide React |
| Backend | Python, Flask, Flask-SQLAlchemy, Flask-CORS, Flasgger |
| Database | SQLite |

## 📁 Project Structure

```
CommEdge/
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
| User | Admins, mentors and mentees | name, email, role, password_hash |
| MentorMentee | Links a mentor to a mentee | mentor_id, mentee_id |
| Coursework | Learning modules | title, description, level |
| Task | Assignments within a course | title, deadline, status |
| Session | Mentoring sessions | mentor_id, mentee_id, date_time, status |
| Feedback | Post-session evaluation | fluency, confidence, notes |

## 🔌 API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check that the API is running |
| POST | `/api/login` | Log in with email and password |
| GET | `/api/admin/stats` | Platform statistics |
| GET, POST | `/api/admin/courses` | List or create coursework |
| GET | `/api/admin/mentors` | List mentors with their mentee count |
| GET | `/api/mentor/mentees` | A mentor's assigned mentees, with progress from session feedback |
| GET, POST | `/api/mentor/sessions` | List or schedule sessions |
| POST | `/api/mentor/feedback` | Submit session feedback |
| GET | `/api/mentee/tasks` | List assigned tasks |

Full interactive docs are available at `http://localhost:5000/apidocs` once the backend is running.

## 🚀 Getting Started

**Prerequisites:** Node.js 18+ and Python 3.9+

**1. Clone the repository**

```bash
git clone https://github.com/hemalatha-0307/CommEdge.git
cd CommEdge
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

Running `seed.py` creates these accounts. Passwords are stored hashed.

| Role | Email | Password |
|---|---|---|
| Admin | admin@commedge.com | demo123 |
| Mentor | sarah@commedge.com | demo123 |
| Mentee | john@student.com | demo123 |

It also adds three courses (Foundations of English, Business Communication, and Placement Ready: Mock Interviews) and two completed sessions with feedback, so the mentor dashboard shows real progress.

## 🧭 If I rebuilt it today

- Token-based authentication on every API route
- Live dashboard statistics from the database
- Saving mentee assignments from the admin console
- Configurable API URL for deployment
- Progress tracking across coursework

---

## 👩‍💻 Author
**Hemalatha M**  
*I build AI that people rely on, and the systems that keep it honest.*

[GitHub](https://github.com/hemalatha-0307) · [LinkedIn](https://www.linkedin.com/in/hemalatha-m07)
