from fastapi import APIRouter, HTTPException
from typing import Literal
from pydantic import BaseModel, Field

class Skill(BaseModel):
    name: str = Field(min_length=1, max_length=30)
    level: Literal["beginner", "intermediate", "advanced"]

router = APIRouter(prefix="/skills")

SKILLS = [
        { "name": "JavaScript", "level": "beginner" },
        { "name": "TypeScript", "level": "intermediate" },
        { "name": "React", "level": "advanced" },
    ]

# cleanup function
def find_skill(name: str):
    for skill in SKILLS:
        if skill["name"].lower() == name.lower():
            return skill      # found it, stop here
    return None  

# GET
@router.get("")         
def read_skill():
    return SKILLS

@router.get("/{name}")
def read_one_skill(name: str):
    skill_exist = find_skill(name)
    if skill_exist:
            return skill_exist
    raise HTTPException(status_code=404, detail="not found")

@router.get("/filter/{level}")
def filter_skills(level: str):
    return [skill for skill in SKILLS if skill["level"] == level]


# POST
@router.post("", status_code=201)    # the code for "Created"
def add_skill(skill: Skill):
    skill_exist = find_skill(skill.name)
    if skill_exist:
        raise HTTPException(status_code=409, detail="Skill already exists")
    SKILLS.append(skill.model_dump())  # turns the object into a dictionary
    return {"success": True , "added": skill.model_dump()}

@router.delete("/{name}", status_code=204)
def delete_skill(name: str):
    skill = find_skill(name)
    if skill is None:
        raise HTTPException(status_code=404, detail="Skill not found")
    SKILLS.remove(skill)
