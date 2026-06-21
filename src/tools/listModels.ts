import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { config } from '../config.js';

export function registerListModelsTool(server: McpServer) {
  server.tool(
    'list_models',
    'Returns the currently configured model metadata for the MCP server.',
    {
      details: z.boolean().optional().default(true),
    },
    async ({ details }) => {
      const payload = {
        configuredModel: config.model,
        baseUrl: config.baseUrl,
        apiKeyConfigured: Boolean(config.apiKey),
        transport: config.transport,
      };

      return {
        content: [
          {
            type: 'text',
            text: details
              ? JSON.stringify(payload, null, 2)
              : JSON.stringify({ configuredModel: config.model }, null, 2),
          },
        ],
      };
    },
  );
}
