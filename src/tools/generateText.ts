import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { config } from '../config.js';
import { getOpenAIClient } from '../providers/openaiClient.js';

export function registerGenerateTextTool(server: McpServer) {
  server.tool(
    'generate_text',
    'Generate text using the configured OpenAI-compatible model.',
    {
      prompt: z.string().min(1),
      model: z.string().optional(),
      temperature: z.number().min(0).max(2).optional(),
      maxTokens: z.number().int().positive().optional(),
    },
    async ({ prompt, model, temperature, maxTokens }, { sendNotification }) => {
      if (!config.apiKey) {
        return {
          content: [
            {
              type: 'text',
              text: 'OPENAI_API_KEY is not configured. Set it in your environment before calling generate_text.',
            },
          ],
        };
      }

      const client = getOpenAIClient();
      const stream = await client.responses.create({
        model: model ?? config.model,
        temperature,
        max_output_tokens: maxTokens,
        input: prompt,
        stream: true,
      });

      // Stream each token as a logging notification. Over HTTP these are
      // delivered on this request's own SSE response, so it stays stateless.
      let text = '';
      for await (const event of stream) {
        if (event.type === 'response.output_text.delta') {
          text += event.delta;
          await sendNotification({
            method: 'notifications/message',
            params: { level: 'info', data: event.delta },
          });
        }
      }

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                model: model ?? config.model,
                response: text,
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );
}
