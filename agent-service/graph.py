import os

from copilotkit import CopilotKitState
from dotenv import load_dotenv
from langchain_litellm import ChatLiteLLM
from langgraph.checkpoint.memory import MemorySaver
from langgraph.graph import END, START, StateGraph

load_dotenv()

# L'objet LLM : LiteLLM enveloppé dans un format que LangGraph comprend.
llm = ChatLiteLLM(model=os.getenv("LLM_MODEL"))


class AgentState(CopilotKitState):
    """État du graphe : la liste des messages (+ la place pour CopilotKit)."""
    pass


def call_llm(state: AgentState):
    """Nœud : envoie toute la conversation au LLM et renvoie sa réponse."""
    response = llm.invoke(state["messages"])
    return {"messages": [response]}


builder = StateGraph(AgentState)
builder.add_node("llm", call_llm)
builder.add_edge(START, "llm")
builder.add_edge("llm", END)

# Graphe sans mémoire : pour les tests en Python (test_graph.py)
graph = builder.compile()

# Graphe avec mémoire : celui que le chat utilisera via AG-UI
agent_graph = builder.compile(checkpointer=MemorySaver())