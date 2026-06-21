import { z } from 'zod';
import { readFile } from 'node:fs/promises';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export function registerReadFileTool(server: McpServer) {
  server.tool(
    'read_file',
    'Reads and returns the text contents of a file on the machine running this server.',
    {
      path: z.string(),
    },
    async ({ path }) => {
      const text = await readFile(path, 'utf8');

      return {
        content: [
          {
            type: 'text',
            text,
          },
        ],
      };
    },
  );
}
