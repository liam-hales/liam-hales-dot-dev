import getPersonaTool from './getPersona.tool';
import getContactTool from './getContact.tool';
import getSkillsTool from './getSkills.tool';
import getWorkflowTool from './getWorkflow.tool';
import getOpportunitiesTool from './getOpportunities.tool';
import getExperienceTool from './getExperience.tool';
import getInterestsTool from './getInterests.tool';
import getProjectsTool from './getProjects.tool';

/**
 * Describes all the `get` tools that can be used
 * by the LLM to fetch the data it needs
 */
export const getTools = {
  getPersona: getPersonaTool,
  getContact: getContactTool,
  getSkills: getSkillsTool,
  getWorkflow: getWorkflowTool,
  getOpportunities: getOpportunitiesTool,
  getExperience: getExperienceTool,
  getInterests: getInterestsTool,
  getProjects: getProjectsTool,
};
