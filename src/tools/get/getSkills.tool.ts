import { tool } from 'ai';
import { z } from 'zod';
import { skillsContent } from '../../content';
import dedent from 'dedent';

/**
 * The `getSkills` tool used to fetch Liam's technical skills — the languages,
 * frameworks, tools and technologies he works with
 */
const getSkillsTool = tool({
  type: 'function',
  title: 'Skills',
  description: dedent`
    Used to fetch Liam's technical skills — the languages, frameworks, tools and technologies
    he works with, including his core day-to-day skills and the full skill set.

    > Call this when the user asks about his skills, tech stack,
    > what he works with, or his expertise in a specific technology.
  `,
  inputSchema: z.object({}),
  execute: (): string => {
    // Return the Markdown
    // content for the tool
    return skillsContent;
  },
});

export default getSkillsTool;
