"use client"

import { CopilotChat } from "@copilotkit/react-core/v2"

export function ChatPanel() {
  return (
    <div className="h-[calc(100vh-9rem)]">
      <CopilotChat />
    </div>
  )
}