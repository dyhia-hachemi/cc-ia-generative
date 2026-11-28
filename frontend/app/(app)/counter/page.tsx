import { Counter } from "@/components/counter"

export default function CounterPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Compteur</h1>
      <p className="text-muted-foreground">
        Test de la communication Next.js → FastAPI.
      </p>
      <Counter />
    </div>
  )
}