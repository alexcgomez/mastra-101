import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";

export const travelAgentV1 = new Agent({
    name: "travel-agent-v1",
    instructions: "You are a helpful assistant that helps with travel planning.",
    model: openai("gpt-4.1-nano"),
});




