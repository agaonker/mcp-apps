import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // 'stdio' | 'http' | 'both'
  transport: process.env.MCP_TRANSPORT ?? 'stdio',
  httpHost: process.env.MCP_HTTP_HOST ?? '127.0.0.1',
  httpPort: Number(process.env.MCP_HTTP_PORT ?? 3000),
  apiKey: process.env.OPENAI_API_KEY ?? '',
  baseUrl: process.env.OPENAI_BASE_URL ?? 'https://api.openai.com/v1',
  model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
};
