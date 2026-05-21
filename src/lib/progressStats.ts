import { questProjects } from '../data/projects'
import type { UserProgress } from '../types'

export function computeOverallPercent(progress: UserProgress): number {
  let total = 0
  let done = 0

  for (const project of questProjects) {
    total += project.steps.length
    const set = new Set(progress.completedStepsByProjectId[project.id] ?? [])
    for (let i = 0; i < project.steps.length; i++) {
      if (set.has(String(i))) done++
    }
  }

  if (total === 0) return 0
  return Math.round((done / total) * 100)
}

export function isProjectSaved(
  progress: UserProgress,
  projectId: string,
): boolean {
  return progress.savedProjectIds.includes(projectId)
}
