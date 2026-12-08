import { content } from '../../skill';

/**
 * Builds the route once at build
 * time and serves it statically
 */
export const dynamic = 'force-static';

/**
 * Used to serve the agent skill `SKILL.md`
 * linked from the discovery index
 *
 * @returns The agent skill `SKILL.md` Markdown
 */
export const GET = (): Response => {
  return new Response(content, {
    headers: {
      ['Content-Type']: 'text/markdown; charset=utf-8',
    },
  });
};
