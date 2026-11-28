import { HttpAgent } from "@ag-ui/client"
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
  InMemoryAgentRunner,
} from "@copilotkit/runtime/v2"

// Même variable d'environnement que pour le BFF du compteur
const FASTAPI_URL = process.env.FASTAPI_URL ?? "http://127.0.0.1:8000"

const runtime = new CopilotRuntime({
  agents: {
    // "default" : le chat utilise cet agent sans qu'on ait à le préciser
    default: new HttpAgent({ url: `${FASTAPI_URL}/agent` }),
  },
  runner: new InMemoryAgentRunner(),
})

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
})

export const GET = handler
export const POST = handler
export const PATCH = handler
export const DELETE = handler