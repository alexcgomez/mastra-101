import { Mastra } from "@mastra/core/mastra";
import { travelAgentV1 } from './agents/travel-agent/travel-agent-v1';
import { travelAgentV2 } from './agents/travel-agent/travel-agent-v2';
import { travelAgentV3 } from './agents/travel-agent/travel-agent-v3';
import { PinoLogger } from "@mastra/loggers";
import { LibSQLStore } from "@mastra/libsql";
import { flightsSearcherMcpServer } from "./mcp-servers/flight-searcher-mcp/flights-searcher-mcp-server";

export const mastra = new Mastra({
  agents: {
    travelAgentV1,
    travelAgentV2,
    travelAgentV3
  },
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
  storage: new LibSQLStore({
    url: ":memory:"
  }),
  mcpServers: {
    flightsSearcherMcpServer
  }
});