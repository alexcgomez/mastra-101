import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";
import { createTool } from "@mastra/core/tools";
import { z } from "zod";

const searchFlightsTool = createTool({
    id: "search_flights",
    description: "Busca vuelos disponibles entre dos ciudades en una fecha específica",
    inputSchema: z.object({
        from: z.string().describe("Ciudad de origen"),
        to: z.string().describe("Ciudad de destino"),
        date: z.string().describe("Fecha del vuelo en formato YYYY-MM-DD")
    }),
    execute: async ({ context: { from, to, date }, mastra }) => {
        const logger = mastra?.getLogger();

        logger?.info(`🔍 Iniciando búsqueda de vuelos...`);
        logger?.info(`📍 Origen: ${from}`);
        logger?.info(`📍 Destino: ${to}`);
        logger?.info(`📅 Fecha: ${date}`);

        const mockFlights = {
            flights: [
                {
                    airline: "Iberia",
                    price: 520,
                    time: "08:30"
                },
                {
                    airline: "Vueling",
                    price: 495,
                    time: "14:15"
                },
                {
                    airline: "Air Europa",
                    price: 580,
                    time: "19:45"
                }
            ]
        };

        return mockFlights;
    }
});

export const travelAgentV2 = new Agent({
    name: "travel-agent-v2",
    instructions: "Eres un asistente útil que ayuda con la planificación de viajes. Puedes buscar vuelos entre ciudades usando la herramienta search_flights.",
    model: openai("gpt-4o-mini"),
    tools: { searchFlightsTool }
});

