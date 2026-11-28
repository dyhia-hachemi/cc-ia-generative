// Adresse de FastAPI, lue côté serveur (jamais envoyée au navigateur)
const FASTAPI_URL = process.env.FASTAPI_URL ?? "http://127.0.0.1:8000"

// Table de correspondance : action reçue du navigateur → vraie route FastAPI
const ROUTES = {
  get: { method: "GET", path: "/counter" },
  increment: { method: "POST", path: "/counter/increment" },
  decrement: { method: "POST", path: "/counter/decrement" },
} as const

export async function POST(request: Request) {
  const { action } = await request.json()
  const target = ROUTES[action as keyof typeof ROUTES]

  if (!target) {
    return Response.json({ error: "Action inconnue" }, { status: 400 })
  }

  try {
    const res = await fetch(`${FASTAPI_URL}${target.path}`, {
      method: target.method,
      cache: "no-store",
    })
    const data = await res.json()
    return Response.json(data, { status: res.status })
  } catch {
    return Response.json({ error: "FastAPI injoignable" }, { status: 502 })
  }
}