
export const STORAGE_KEY = 'promotion_ai_tasker_data';

export const AI_MODELS = {
  EXTRACTION: 'gemini-3-flash-preview',
  LOGIC: 'gemini-3-pro-preview'
};

export const PROMPTS = {
  EXTRACTION: `
    You are a professional project manager. Extract actionable tasks from the provided unstructured text (meeting notes, emails, brain dumps).
    For each task, provide:
    - title (concise)
    - description (clear action)
    - priority (low, medium, high)
    - suggestedAssignee (match name from the provided team list if possible, else null)
    - estimatedDays (number)
    - riskScore (0-10, where 10 is very high risk of delay or blocker)
    - riskReason (why it might fail)

    Return ONLY a JSON array.
  `,
  SCHEDULING: `
    Given a list of tasks and a project start date, suggest start and end dates for each. 
    Consider priority and logical flow (high priority tasks usually start earlier).
    Return ONLY a JSON mapping of task titles to {startDate, endDate}.
  `
};

export const DEFAULT_TEAM: any[] = [
  { id: '1', name: 'Alex Rivera', role: 'Engineering Lead', skills: ['Backend', 'Cloud', 'Architecture'] },
  { id: '2', name: 'Sam Chen', role: 'Product Designer', skills: ['UI/UX', 'Research', 'Prototyping'] },
  { id: '3', name: 'Jordan Taylor', role: 'Marketing Specialist', skills: ['Content', 'Social Media', 'Ads'] },
  { id: '4', name: 'Casey Morgan', role: 'Operations Manager', skills: ['Logistics', 'Finance', 'HR'] }
];

export const INITIAL_TEMPLATES: any[] = [
  {
    id: 't1',
    name: 'New Employee Onboarding',
    description: 'Standard checklist for onboarding a new hire in People Ops.',
    tasks: [
      { title: 'IT Setup', description: 'Provision laptop and software access.', priority: 'high' },
      { title: 'Welcome Lunch', description: 'Schedule team intro meal.', priority: 'low' },
      { title: 'Contract Signing', description: 'Review and file all legal documents.', priority: 'high' }
    ]
  }
];
