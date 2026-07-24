# TMS Platform — BharatYuva

A full-stack web platform for the TMS Foundation (BharatYuva), built with **React (Vite)** on the frontend and **Django REST Framework** on the backend.

## Project Structure

```
tms-platform/
├── frontend/       → React (Vite + Tailwind CSS) web app
├── backend/        → Django REST Framework API & Admin
├── deployment/     → Render/Vercel deployment configs & notes
├── docs/           → Project documentation
├── infrastructure/ → Infrastructure-as-code (future)
├── scripts/        → Utility scripts (DB seed, migrations, etc.)
├── services/       → Shared micro-services (future)
├── tests/          → Integration & E2E tests (future)
└── tools/          → Developer tooling & helpers
```

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## Deployment
- **Frontend:** Vercel (root directory: `frontend`)
- **Backend:** Render (root directory: `backend`)
- **Database:** Supabase PostgreSQL
