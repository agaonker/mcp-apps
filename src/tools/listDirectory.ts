import { z } from 'zod';
import { readdir } from 'node:fs/promises';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export function registerListDirectoryTool(server: McpServer) {
  server.tool(
    'list_directory',
    'Lists the files and folders at a path on the machine running this server.',
    {
      path: z.string(),
    },
    async ({ path }) => {
      const entries = await readdir(path, { withFileTypes: true });
      const listing = entries.map((entry) =>
        entry.isDirectory() ? `${entry.name}/` : entry.name,
      );

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ path, entries: listing }, null, 2),
          },
        ],
      };
    },
  );
}
