from fastapi import FastAPI, HTTPException

app = FastAPI()          # which class did you import?

SKILLS = [
        { "name": "JavaScript", "level": "beginner" },
        { "name": "TypeScript", "level": "intermediate" },
        { "name": "React", "level": "advanced" },
    ]

@app.get("/")      # the root path
def read_root():
    return {"message": "home"}   # any text, in quotes

@app.get("/api")      # the root path
def read_greet():
    return {"message": "hello from py"}   # any text, in quotes

@app.get("/skills")
def read_skill():
    return SKILLS

@app.get("/skills/{name}")
def read_one_skill(name: str):
    for skill in SKILLS:
        if skill["name"] == name:
            return skill
    raise HTTPException(status_code=404, detail="not found")

@app.get("/skills/filter/{level}")
def filter_skills(level: str):
    return [skill for skill in SKILLS if skill["level"] == level]
