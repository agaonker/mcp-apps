import { createServer as createHttpServer } from 'node:http';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { config } from './config.js';
import { registerHealthTool } from './tools/health.js';
import { registerGenerateTextTool } from './tools/generateText.js';
import { registerListModelsTool } from './tools/listModels.js';
import { registerEchoTool } from './tools/echo.js';
import { registerListDirectoryTool } from './tools/listDirectory.js';
import { registerReadFileTool } from './tools/readFile.js';

function createServer() {
  const server = new McpServer(
    { name: 'mcp-openai-server', version: '1.0.0' },
    { capabilities: { logging: {} } },
  );

  registerHealthTool(server);
  registerGenerateTextTool(server);
  registerListModelsTool(server);
  registerEchoTool(server);
  registerListDirectoryTool(server);
  registerReadFileTool(server);

  return server;
}

async function startStdio() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP server listening on stdio');
}

function startHttp() {
  // Stateless mode: a fresh server + transport per request, so any box behind
  // a load balancer can answer any request with no session affinity.
  const httpServer = createHttpServer(async (req, res) => {
    const server = createServer();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    res.on('close', () => {
      transport.close();
      server.close();
    });
    await server.connect(transport);
    await transport.handleRequest(req, res);
  });

  httpServer.listen(config.httpPort, config.httpHost, () => {
    console.error(`MCP server listening on http://${config.httpHost}:${config.httpPort}`);
  });
}

async function main() {
  if (config.transport === 'stdio' || config.transport === 'both') {
    await startStdio();
  }
  if (config.transport === 'http' || config.transport === 'both') {
    startHttp();
  }
}

main().catch((error) => {
  console.error('Failed to start MCP server:', error);
  process.exit(1);
});
