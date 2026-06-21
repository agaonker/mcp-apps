import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { config } from '../config.js';

export function registerHealthTool(server: McpServer) {
  server.tool(
    'server_health',
    'Checks whether the MCP server and provider configuration are ready.',
    {
      includeConfig: z.boolean().optional().default(true),
    },
    async ({ includeConfig }) => {
      const payload = {
        status: 'ok',
        transport: config.transport,
        model: config.model,
        baseUrl: config.baseUrl,
        apiKeyConfigured: Boolean(config.apiKey),
      };

      return {
        content: [
          {
            type: 'text',
            text: includeConfig
              ? JSON.stringify(payload, null, 2)
              : JSON.stringify({ status: 'ok' }, null, 2),
          },
        ],
      };
    },
  );
}
