import type { InterestId } from '../types'
import type { QuestProject } from '../types'
import { questProjects } from '../data/projects'

const interestToTypes: Record<
  InterestId,
  QuestProject['productType'][]
> = {
  frontend: ['education', 'game', 'commerce'],
  design: ['creative', 'products'],
  products: ['products', 'business'],
  games: ['game'],
  data: ['commerce', 'analytics'],
  automation: ['business', 'teamwork'],
}

export function recommendedProjects(
  interests: InterestId[],
  limit = 3,
): QuestProject[] {
  if (!interests.length) return questProjects.slice(0, limit)

  const types = new Set<QuestProject['productType']>()
  for (const i of interests) {
    interestToTypes[i].forEach((t) => types.add(t))
  }

  const scored = questProjects
    .filter((p) => types.has(p.productType))
    .slice()

  return scored.slice(0, limit).length
    ? scored.slice(0, limit)
    : questProjects.slice(0, limit)
}

export function todaysChallengeProject(): QuestProject {
  const day = Date.now() / 86_400_000
  const idx = Math.floor(day) % questProjects.length
  return questProjects[idx]!
}
