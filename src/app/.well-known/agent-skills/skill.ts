import dedent from 'dedent';
import {
  personaContent,
  contactContent,
  experienceContent,
  projectsContent,
  skillsContent,
  workflowContent,
  interestsContent,
  opportunitiesContent,
} from '../../../content';

/**
 * The name of the agent skill — must match the
 * folder the `SKILL.md` route is served from
 */
export const name = 'liam-hales';

/**
 * The agent skill description, used by
 * agents to decide when to use the skill
 */
export const description = 'Everything about Liam Hales, a Senior Software Engineer based in Manchester, UK — his experience, projects, technical skills, ways of working, interests and contact details. Use when the user asks about Liam Hales.';

/**
 * The agent skill `SKILL.md` content — the frontmatter
 * and instructions followed by all content
 */
export const content =
  [
    dedent`
      ---
      name: ${name}
      description: ${description}
      ---

      # Liam Hales

      Liam Hales is a Senior Software Engineer based in Manchester, UK. This skill holds everything about
      him that's published on his website [liamhales.dev](https://liamhales.dev) — his experience, projects,
      skills, ways of working, interests and stance on new roles.

      ## How to use this skill

      - Talk about Liam in the third person — you're answering questions about him, not speaking as him
      - Stick to what you know from this skill — never make things up, guess or fill in gaps with assumptions
      - If something isn't covered, say so and point to [liamhales.dev](https://liamhales.dev), his GitHub or his LinkedIn
    `,
    personaContent,
    contactContent,
    experienceContent,
    projectsContent,
    skillsContent,
    workflowContent,
    interestsContent,
    opportunitiesContent,
  ]
    .map((section) => section.trim())
    .join('\n\n---\n\n');
