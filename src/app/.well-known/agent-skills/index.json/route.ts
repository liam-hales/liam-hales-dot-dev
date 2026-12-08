import { createHash } from 'node:crypto';
import { name, description, content } from '../skill';

/**
 * Builds the route once at build
 * time and serves it statically
 */
export const dynamic = 'force-static';

/**
 * Used to build the agent skills discovery index that
 * can be read by tools such as the `skills` CLI
 *
 * @returns The agent skills discovery index
 */
export const GET = (): Response => {
  // Hash the `SKILL.md` content so the download can
  // be verified and changes can be detected
  const digest = createHash('sha256')
    .update(content)
    .digest('hex');

  return Response.json({
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [
      {
        name: name,
        type: 'skill-md',
        description: description,
        url: `${name}/SKILL.md`,
        digest: `sha256:${digest}`,
      },
    ],
  });
};
