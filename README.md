# TMS Platform — BharatYuva

Welcome to the **TMS Platform (BharatYuva)** repository! This is a modern, full-stack web application developed for the TMS Foundation. The platform serves as a digital hub to foster research endeavors within Bharat, host educational workshops, and manage various foundation programs.

The system is built as a monorepo consisting of a visually striking **React (Vite)** frontend and a robust **Django REST Framework** backend, utilizing **Supabase PostgreSQL** for data storage.

---

## 🚀 Features

- **CAiSMD Workshop Hub**: A comprehensive, interactive portal for the *Computational Applications in Secondary Metabolite Discovery* workshop. Features include speaker libraries, event archives (2021 & 2022), downloadable materials, and embedded registration forms.
- **Dynamic Program Wings**: Dedicated sections dynamically showcasing different operational wings (e.g., EViNetCo, Life Sciences, Agriculture) detailing missions and initiatives.
- **Premium Design System**: Implemented using Tailwind CSS and Framer Motion, delivering a modern, responsive, and glassmorphism-inspired "wow" factor with fluid micro-animations across all devices.
- **Unified API Infrastructure**: Django backend providing robust API endpoints linking dynamic database models (e.g., FAQ models, user registrations, speaker data) securely to the frontend.

---

## 🛠️ Technology Stack

**Frontend:**
- React 18, Vite
- React Router DOM
- Tailwind CSS
- Framer Motion (Animations)
- Lucide React (Iconography)

**Backend:**
- Python 3
- Django & Django REST Framework
- Supabase PostgreSQL
- Gunicorn, WhiteNoise

**Infrastructure & Deployment:**
- **Frontend Hosting:** Vercel (Production)
- **Backend Hosting:** Render
- **Database:** Supabase

---

## 📁 Repository Structure

```text
tms-platform/
├── frontend/       → The React/Vite web application
├── backend/        → The Django REST Framework application
├── deployment/     → CI/CD configurations and deployment notes
├── docs/           → General architectural documentation
├── scripts/        → Utility scripts (database seeding, helpers)
└── Makefile        → Command shortcuts for environment management
```

---

## 💻 Getting Started (Local Development)

To run the entire platform locally, you will need **Node.js** (for the frontend) and **Python 3** (for the backend). 

### 1. Backend Setup (Django)

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

**Step A: Create and activate a virtual environment**
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

**Step B: Install Dependencies and Configure**
```bash
pip install -r requirements.txt
```
*(Ensure you have a `.env` file in the `backend/` directory containing your Supabase PostgreSQL credentials and `SECRET_KEY`).*

**Step C: Run the Database Migrations and server**
```bash
python manage.py migrate
python manage.py runserver
# The API will now be running on http://127.0.0.1:8000
```

### 2. Frontend Setup (React/Vite)

Open a completely new, separate terminal and navigate into the frontend directory:

```bash
cd frontend
```

**Step A: Install NPM Dependencies**
```bash
npm install
```

**Step B: Start the Development Server**
```bash
npm run dev
# The website will now be running on http://localhost:5173
```

---

## ⚡ Makefile Shortcuts
For convenience on UNIX-like environments (or Windows with `make` installed), you can spin up the platform quickly from the repository root using the Makefile:
- `make frontend-dev` : Installs packages and starts the React frontend.
- `make backend-dev` : Activates backend dependencies and starts the Django server.
- `make migrate` : Runs Django database migrations.
