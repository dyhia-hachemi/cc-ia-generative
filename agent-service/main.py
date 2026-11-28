from ag_ui_langgraph import add_langgraph_fastapi_endpoint
from copilotkit import LangGraphAGUIAgent

from graph import agent_graph

from fastapi import FastAPI

app = FastAPI(title="Agent service")

add_langgraph_fastapi_endpoint(
    app=app,
    agent=LangGraphAGUIAgent(
        name="default",
        description="Agent conversationnel simple (START → LLM → END).",
        graph=agent_graph,
    ),
    path="/agent",
)

# État du compteur, gardé en mémoire dans le processus Python
counter = 0


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/counter")
def get_counter():
    return {"value": counter}


@app.post("/counter/increment")
def increment():
    global counter
    counter += 1
    return {"value": counter}


@app.post("/counter/decrement")
def decrement():
    global counter
    counter -= 1
    return {"value": counter}