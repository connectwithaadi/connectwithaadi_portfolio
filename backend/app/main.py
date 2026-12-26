"""
Aditya Kumar Singh — Portfolio API
FastAPI backend serving profile info, projects (with multi-category support),
a contact form endpoint, and a resume download.
"""
import json
import os
from datetime import datetime
from pathlib import Path
from typing import List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, EmailStr, Field

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
STATIC_DIR = BASE_DIR / "static"
PROJECTS_FILE = DATA_DIR / "projects.json"
PROFILE_FILE = DATA_DIR / "profile.json"
MESSAGES_FILE = DATA_DIR / "messages.json"
RESUME_FILE = STATIC_DIR / "Aditya_Kumar_Singh_Resume.pdf"

app = FastAPI(
    title="Aditya Kumar Singh — Portfolio API",
    description="Backend powering the portfolio site: profile, projects, contact form, resume.",
    version="1.0.0",
)

# Allow the Vite dev server + any deployed frontend origin to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this to your deployed frontend domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Models ----------

class Project(BaseModel):
    id: str
    title: str
    description: str
    long_description: Optional[str] = None
    tech: List[str]
    categories: List[str]
    github: Optional[str] = None
    demo: Optional[str] = None
    featured: bool = False
    image: Optional[str] = None


class ExperienceEntry(BaseModel):
    role: str
    org: str
    duration: str
    description: str
    current: bool = False


class Profile(BaseModel):
    name: str
    tagline: str
    bio: str
    location: Optional[str] = None
    email: str
    links: dict
    skills: Optional[List[str]] = None
    experience: Optional[List[ExperienceEntry]] = None


class ContactMessage(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(..., min_length=1, max_length=5000)


# ---------- Helpers ----------

def _load_json(path: Path):
    if not path.exists():
        raise HTTPException(status_code=500, detail=f"Data file missing: {path.name}")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def _append_message(entry: dict):
    MESSAGES_FILE.parent.mkdir(parents=True, exist_ok=True)
    messages = []
    if MESSAGES_FILE.exists():
        with open(MESSAGES_FILE, "r", encoding="utf-8") as f:
            try:
                messages = json.load(f)
            except json.JSONDecodeError:
                messages = []
    messages.append(entry)
    with open(MESSAGES_FILE, "w", encoding="utf-8") as f:
        json.dump(messages, f, indent=2, ensure_ascii=False)


# ---------- Routes ----------

@app.get("/")
def root():
    return {"status": "ok", "service": "portfolio-api"}


@app.get("/api/profile", response_model=Profile)
def get_profile():
    return _load_json(PROFILE_FILE)


@app.get("/api/projects", response_model=List[Project])
def get_projects(category: Optional[str] = None):
    """
    Return all projects, or filter by a single category (case-insensitive).
    A project can belong to more than one category (e.g. 'Backend' + 'RAG'),
    so it will show up under every matching filter.
    """
    projects = _load_json(PROJECTS_FILE)
    if category and category.lower() != "all":
        projects = [
            p for p in projects
            if category.lower() in [c.lower() for c in p.get("categories", [])]
        ]
    return projects


@app.get("/api/categories", response_model=List[str])
def get_categories():
    projects = _load_json(PROJECTS_FILE)
    cats = set()
    for p in projects:
        cats.update(p.get("categories", []))
    return ["All"] + sorted(cats)


@app.get("/api/projects/{project_id}", response_model=Project)
def get_project(project_id: str):
    projects = _load_json(PROJECTS_FILE)
    for p in projects:
        if p["id"] == project_id:
            return p
    raise HTTPException(status_code=404, detail="Project not found")


@app.post("/api/contact")
def post_contact(payload: ContactMessage):
    entry = payload.model_dump()
    entry["received_at"] = datetime.utcnow().isoformat() + "Z"
    _append_message(entry)
    return {"ok": True, "message": "Thanks! Your message has been received."}


@app.get("/api/resume")
def download_resume():
    if not RESUME_FILE.exists():
        raise HTTPException(status_code=404, detail="Resume not uploaded yet")
    return FileResponse(
        path=RESUME_FILE,
        media_type="application/pdf",
        filename="Aditya_Kumar_Singh_Resume.pdf",
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
