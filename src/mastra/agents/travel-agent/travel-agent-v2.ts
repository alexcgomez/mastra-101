import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";
import { searchFlightsTool } from "../../tools/search-flights-tool";

export const travelAgentV2 = new Agent({
    name: "travel-agent-v2",
    instructions: "Eres un asistente útil que ayuda con la planificación de viajes. Puedes buscar vuelos entre ciudades usando la herramienta search_flights.",
    model: openai("gpt-4o-mini"),
    tools: { searchFlightsTool }
});

