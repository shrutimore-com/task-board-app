from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Task Board API")

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Models ----------

class Task(BaseModel):
    id: int
    title: str
    completed: bool = False

class TaskCreate(BaseModel):
    title: str

# ---------- In-memory storage ----------

tasks: List[Task] = []
current_id = 1

# ---------- API Endpoints ----------

@app.get("/tasks", response_model=List[Task])
def get_tasks():
    return tasks

@app.post("/tasks", response_model=Task)
def add_task(task: TaskCreate):
    global current_id
    new_task = Task(id=current_id, title=task.title)
    tasks.append(new_task)
    current_id += 1
    return new_task

@app.put("/tasks/{task_id}", response_model=Task)
def complete_task(task_id: int):
    for task in tasks:
        if task.id == task_id:
            task.completed = True
            return task
    raise HTTPException(status_code=404, detail="Task not found")

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    global tasks
    tasks = [t for t in tasks if t.id != task_id]
    return {"message": "Task deleted"}

# ---------- Unique Feature (GenAI-style) ----------

@app.post("/tasks/improve")
def improve_task(title: str):
    """
    Simulated GenAI task enhancement
    """
    improved = f"Complete '{title}' with clear steps and focused effort today"
    return
