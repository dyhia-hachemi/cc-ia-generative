import { ChatPanel } from "@/components/chat-panel"

export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Home</h1>
      <ChatPanel />
    </div>
  )
}