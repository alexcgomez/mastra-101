import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";
import { MCPClient } from "@mastra/mcp";


// Exactamente la misma configuración que V2, pero con herramientas MCP
export const travelAgentV3 = new Agent({
    name: "travel-agent-v3",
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
    }
});
