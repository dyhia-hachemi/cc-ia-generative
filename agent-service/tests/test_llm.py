import os
from dotenv import load_dotenv
from litellm import completion

load_dotenv()  # lit le fichier .env : GROQ_API_KEY devient disponible

response = completion(
    model=os.getenv("LLM_MODEL"),
    messages=[{"role": "user", "content": "Dis bonjour en une phrase."}],
)
print(response.choices[0].message.content)