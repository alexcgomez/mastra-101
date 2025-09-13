import { MCPServer } from "@mastra/mcp";
 
import { testAgent } from "../agents/test-agent";
import { testWorkflow } from "../workflows/test-workflow";
import { testTool } from "../tools/test-tool";
import { searchFlightsTool } from "../../tools/search-flights-tool";
 
export const flightsSearcherMcpServer = new MCPServer({
  id: "flights-searcher-mcp-server",
  name: "Flights Searcher MCP Server",
  description: "A MCP server that allows you to search for flights",
  version: "1.0.0",
  tools: { searchFlightsTool },
});