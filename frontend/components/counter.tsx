"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type Action = "get" | "increment" | "decrement"

const ERROR_MESSAGE =
  "Impossible de joindre le service FastAPI. Est-il lancé ?"

// Envoie une action au BFF et renvoie la valeur du compteur
async function callCounter(action: Action): Promise<number> {
  const res = await fetch("/api/counter", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action }),
  })
  if (!res.ok) throw new Error(`Erreur ${res.status}`)
  const data = await res.json()
  return data.value
}

export function Counter() {
  const [value, setValue] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Au premier affichage : lire la valeur actuelle dans FastAPI
  useEffect(() => {
    callCounter("get")
      .then(setValue)
      .catch(() => setError(ERROR_MESSAGE))
  }, [])

  // Au clic : envoyer l'action, puis mettre à jour l'état avec la réponse
  async function handleClick(action: "increment" | "decrement") {
    setError(null)
    try {
      setValue(await callCounter(action))
    } catch {
      setError(ERROR_MESSAGE)
    }
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Compteur</CardTitle>
        <CardDescription>
          La valeur est stockée dans FastAPI, via le BFF de Next.js.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-center text-5xl font-bold tabular-nums">
          {value ?? "…"}
        </p>
        <div className="flex justify-center gap-2">
          <Button variant="outline" onClick={() => handleClick("decrement")}>
            − 1
          </Button>
          <Button onClick={() => handleClick("increment")}>+ 1</Button>
        </div>
        {error && <p className="text-center text-sm text-red-600">{error}</p>}
      </CardContent>
    </Card>
  )
}