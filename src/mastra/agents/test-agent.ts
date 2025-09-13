import { openai } from "@ai-sdk/openai";
import { Agent } from "@mastra/core/agent";

export const testAgent = new Agent({
    name: "test-agent",
    instructions: "You are a helpful assistant.",
    model: openai("gpt-4o")
});

const stream = await testAgent.streamVNext([
  { role: "user", content: `
    Resuelve el siguiente problema paso a paso, explicando cada operación y luego da la respuesta final:
¿Cuánto es (24 ÷ 3) + (15 × 2)?

    ` }
  ]);
   
for await (const chunk of stream.fullStream) {
    if (chunk.type === "reasoning-delta") {
        process.stdout.write(chunk.payload.text);
    }
}