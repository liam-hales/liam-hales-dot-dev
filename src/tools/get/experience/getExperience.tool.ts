import { tool } from 'ai';
import { z } from 'zod';
import dedent from 'dedent';
import content from './getExperience.content.md';

/**
 * The `getExperience` tool used to fetch Liam's experience — a breakdown of his professional career,
 * the roles he's worked in, what he worked on, and the certifications he's earned along the way
 */
const getExperienceTool = tool({
  type: 'function',
  title: 'Experience',
  description: dedent`
    Used to fetch Liam's experience — a breakdown of his professional career, the roles he's
    worked in, what he worked on, and the certifications he's earned along the way.

    > Call this when the user asks about his background, employers, previous jobs,
    > career progression, what he's built, or any certifications he holds.
  `,
  inputSchema: z.object({}),
  execute: (): string => {
    // Return the Markdown
    // content for the tool
    return content;
  },
});

export default getExperienceTool;
