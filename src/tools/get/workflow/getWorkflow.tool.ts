import { tool } from 'ai';
import { z } from 'zod';
import dedent from 'dedent';
import content from './getWorkflow.content.md';

/**
 * The `getWorkflow` tool used to fetch how Liam approaches his day-to-day work as a
 * senior software engineer — task management, deep work, PR culture, and AI usage
 */
const getWorkflowTool = tool({
  type: 'function',
  title: 'Workflow',
  description: dedent`
    Used to fetch how Liam approaches his day-to-day work as a senior software
    engineer — task management, deep work, PR culture, and AI usage.

    > Call this when the user asks how he works, how he uses
    > AI or anything about his ways of working.
  `,
  inputSchema: z.object({}),
  execute: (): string => {
    // Return the Markdown
    // content for the tool
    return content;
  },
});

export default getWorkflowTool;
