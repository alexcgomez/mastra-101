import { createTool } from "@mastra/core/tools";
import { z } from "zod";

export const searchFlightsTool = createTool({
    id: "search_flights",
    description: "Busca vuelos disponibles entre dos ciudades en una fecha específica",
    inputSchema: z.object({
        from: z.string().describe("Ciudad de origen"),
        to: z.string().describe("Ciudad de destino"),
        date: z.string().describe("Fecha del vuelo en formato YYYY-MM-DD")
    }),
    execute: async ({ context: { from, to, date } }) => {

        console.info(`Looking for flights from ${from} to ${to} on ${date}`);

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