import { Mastra } from "@mastra/core/mastra";
import { travelAgentV1 } from './agents/travel-agent/travel-agent-v1';
import { travelAgentV2 } from './agents/travel-agent/travel-agent-v2';
import { PinoLogger } from "@mastra/loggers";
import { FileTransport } from "@mastra/loggers/file";
import { LibSQLStore } from "@mastra/libsql";
 
export const mastra = new Mastra({
  agents: { travelAgentV1, travelAgentV2 },
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
    transports: {
      file: new FileTransport({ 
        path: ".mastra/logs/application.log" 
      })
    },
  }),
  storage: new LibSQLStore({
    url: ":memory:"
  }),
});