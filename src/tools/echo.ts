import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export function registerEchoTool(server: McpServer) {
  server.tool(
    'echo',
    'Returns the provided message back. Useful for testing the connection.',
    {
      message: z.string(),
    },
    async ({ message }) => {
      return {
        content: [
          {
            type: 'text',
            text: message,
          },
        ],
      };
    },
  );
}
