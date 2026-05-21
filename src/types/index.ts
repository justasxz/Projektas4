export type ExperienceLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'

export type InterestId =
  | 'frontend'
  | 'design'
  | 'products'
  | 'games'
  | 'data'
  | 'automation'

export interface User {
  id: string
  name: string
  email: string
  passwordDemo: string
  createdAt: string
}

export interface UserProfile {
  experienceLevel: ExperienceLevel
  interests: InterestId[]
  completedOnboarding: boolean
}

export type ProductTypeId =
  | 'education'
  | 'business'
  | 'creative'
  | 'products'
  | 'game'
  | 'analytics'
  | 'commerce'
  | 'teamwork'

export type Difficulty = 'lengvas' | 'vidutinis' | 'sunkus'

export type DurationBucket = 'iki savaitės' | '1–3 savaitės' | 'ilgiau'

export interface QuestProject {
  id: string
  title: string
  shortDescription: string
  productType: ProductTypeId
  difficulty: Difficulty
  duration: DurationBucket
  learningGoals: string[]
  finalOutcome: string
  features: string[]
  suggestedStack: string[]
  cursorPrompt: string
  steps: string[]
}

export interface SavedPromptEntry {
  id: string
  projectId: string
  projectTitle: string
  promptText: string
  savedAt: string
}

export interface UserProgress {
  startedProjectIds: string[]
  completedProjectIds: string[]
  savedProjectIds: string[]
  savedPrompts: SavedPromptEntry[]
  completedStepsByProjectId: Record<string, string[]>
}

export const emptyProgress = (): UserProgress => ({
  startedProjectIds: [],
  completedProjectIds: [],
  savedProjectIds: [],
  savedPrompts: [],
  completedStepsByProjectId: {},
})
