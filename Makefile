## ─── TMS Platform Makefile ──────────────────────────────────────────────────

frontend-dev:
	cd frontend && npm install && npm run dev

backend-dev:
	cd backend && pip install -r requirements.txt && python manage.py runserver

migrate:
	cd backend && python manage.py migrate

createsuperuser:
	cd backend && python manage.py createsuperuser

build-frontend:
	cd frontend && npm run build
