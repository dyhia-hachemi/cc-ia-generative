from graph import graph

# afficher la structure du graphe (texte au format Mermaid)
print(graph.get_graph().draw_mermaid())

result = graph.invoke(
    {"messages": [{"role": "user", "content": "Explique en deux phrases ce qu'est LangGraph."}]}
)

# result["messages"] contient toute la conversation : on affiche la dernière réponse
print(result["messages"][-1].content)