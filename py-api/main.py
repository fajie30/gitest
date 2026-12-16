from fastapi import FastAPI, HTTPException
from routers import skills

app = FastAPI()          # which class did you import?

app.include_router(skills.router)

@app.get("/")      # the root path
def read_root():
    return {"message": "home"}   # any text, in quotes

@app.get("/api")      # the root path
def read_greet():
    return {"message": "hello from py"}   # any text, in quotes

