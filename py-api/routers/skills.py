from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/skills")

SKILLS = [
        { "name": "JavaScript", "level": "beginner" },
        { "name": "TypeScript", "level": "intermediate" },
        { "name": "React", "level": "advanced" },
    ]


@router.get("")         
def read_skill():
    return SKILLS

@router.get("/{name}")
def read_one_skill(name: str):
    for skill in SKILLS:
        if skill["name"] == name:
            return skill
    raise HTTPException(status_code=404, detail="not found")

@router.get("/filter/{level}")
def filter_skills(level: str):
    return [skill for skill in SKILLS if skill["level"] == level]
