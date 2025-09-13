import { Mastra } from "@mastra/core/mastra";
import { travelAgentV1 } from './agents/travel-agent/travel-agent-v1';
import { travelAgentV2 } from './agents/travel-agent/travel-agent-v2';
import { PinoLogger } from "@mastra/loggers";
import { LibSQLStore } from "@mastra/libsql";
 
export const mastra = new Mastra({
  agents: { travelAgentV1, travelAgentV2 },
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'debug',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  }),
  storage: new LibSQLStore({
    url: ":memory:"
  }),
});