import { tool } from 'ai';
import { z } from 'zod';
import { projectsContent } from '../../content';
import dedent from 'dedent';

/**
 * The `getProjects` tool used to fetch the projects Liam has built — each with a name,
 * description, GitHub link and a list of details about said project
 */
const getProjectsTool = tool({
  type: 'function',
  title: 'Projects',
  description: dedent`
    Used to fetch the projects Liam has built — each with a name, description,
    GitHub link and a list of details about said project.

    > Call this when the user asks about his projects,
    > what he's built, or to see his work.
  `,
  inputSchema: z.object({}),
  execute: (): string => {
    // Return the Markdown
    // content for the tool
    return projectsContent;
  },
});

export default getProjectsTool;
