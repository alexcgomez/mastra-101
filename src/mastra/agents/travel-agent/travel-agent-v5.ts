import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";
import { MCPClient } from "@mastra/mcp";
import { Memory } from "@mastra/memory";
import { 
    createAnswerRelevancyScorer,
    createToxicityScorer 
  } from "@mastra/evals/scorers/llm";

// Exactamente la misma configuración que V3, pero con memoria y modelo razonador
export const travelAgentV5 = new Agent({
    name: "travel-agent-v5",
    instructions: "Eres un asistente útil que ayuda con la planificación de viajes. Puedes buscar vuelos entre ciudades usando la herramienta search_flights.",
    model: openai("gpt-4o-mini"),
    tools: async () => {
        const flightsSearcherMcpClient = new MCPClient({
            id: "flights-searcher-mcp-client",
            servers: {
                flightsSearcherMcpServer: {
                    url: new URL(`http://localhost:4111/api/mcp/flights-searcher-mcp-server/mcp`)
                },
            }
        });
        return await flightsSearcherMcpClient.getTools()
    },
    memory: new Memory({

        options: {
            workingMemory: {
                enabled: true
            }
        }
    }),
    scorers: {
        relevancy: {
          scorer: createAnswerRelevancyScorer({ model: openai("gpt-4o-mini") }),
          sampling: { type: "ratio", rate: 0.5 }
        },
        safety: {
          scorer: createToxicityScorer({ model: openai("gpt-4o-mini") }),
          sampling: { type: "ratio", rate: 1 }
        }
      }
});