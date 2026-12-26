# Aditya Kumar Singh — Portfolio

FastAPI backend + React (Vite) frontend. Bento-grid design, Framer Motion
hover/page animations, multi-page routing (Home / Projects / About /
Contact), and a Projects page where a single project can belong to more
than one category (e.g. a RAG project is tagged both "RAG" and "Backend").

## Structure

```
portfolio/
  backend/
    app/main.py          # FastAPI app (profile, projects, contact, resume)
    data/profile.json     # your info — edit this
    data/projects.json    # your projects — edit this (categories are a list!)
    static/*.pdf           # resume — replace the placeholder with the real one
  frontend/
    src/pages/             # Home, Projects, About, Contact
    src/components/        # Navbar, ProjectCard, SocialBar, animations, etc.
```

## Run the backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API will be live at http://localhost:8000 — check http://localhost:8000/docs
for interactive Swagger docs.

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Opens at http://localhost:5173. Vite is already configured to proxy
`/api/*` requests to `http://localhost:8000`, so no extra env setup is
needed for local dev.

## Editing your content

- **Profile / bio / skills / links** → `backend/data/profile.json`
- **Projects** → `backend/data/projects.json`
  - `categories` is a list — add the same project to multiple categories
    by listing more than one tag (e.g. `["RAG", "Backend", "LLM"]`).
  - Remove the `placeholder-project` entry once you add real ones.
- **Resume** → replace `backend/static/Aditya_Kumar_Singh_Resume.pdf` with
  your real PDF (keep the same filename, or update it in
  `backend/app/main.py`).
- **Colors/fonts** → `frontend/tailwind.config.js` and the Google Fonts
  link in `frontend/index.html`.

## Contact form

Submissions are appended to `backend/data/messages.json`. For production,
wire `post_contact()` in `backend/app/main.py` to an email service (e.g.
SMTP, Resend, SendGrid) instead of (or in addition to) writing to disk.

## Deploying

- Backend: any ASGI host (Render, Railway, Fly.io, a VPS with
  `uvicorn`/`gunicorn`).
- Frontend: `npm run build` → deploy the `dist/` folder (Vercel, Netlify,
  Cloudflare Pages). Set `VITE_API_URL` to your deployed backend's `/api`
  URL before building.
