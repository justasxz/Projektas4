import localforage from 'localforage'
import { nanoid } from 'nanoid'
import type { SavedPromptEntry, User, UserProfile, UserProgress } from '../types'
import { emptyProgress } from '../types'

const store = localforage.createInstance({
  name: 'cursor-quest-lab',
  storeName: 'app',
  description: 'Cursor Quest Lab lokaliai saugomi duomenys',
})

const KEYS = {
  users: 'cql:users',
  session: 'cql:session',
  profiles: 'cql:profiles',
  progress: 'cql:progress',
} as const

type Session = { userId: string }

type ProfileMap = Record<string, UserProfile>
type ProgressMap = Record<string, UserProgress>

async function readUsers(): Promise<User[]> {
  return (await store.getItem<User[]>(KEYS.users)) ?? []
}

async function writeUsers(users: User[]): Promise<void> {
  await store.setItem(KEYS.users, users)
}

async function readSession(): Promise<Session | null> {
  return (await store.getItem<Session | null>(KEYS.session)) ?? null
}

async function writeSession(session: Session | null): Promise<void> {
  if (session) await store.setItem(KEYS.session, session)
  else await store.removeItem(KEYS.session)
}

async function readProfiles(): Promise<ProfileMap> {
  return (await store.getItem<ProfileMap>(KEYS.profiles)) ?? {}
}

async function writeProfiles(map: ProfileMap): Promise<void> {
  await store.setItem(KEYS.profiles, map)
}

async function readProgressMap(): Promise<ProgressMap> {
  return (await store.getItem<ProgressMap>(KEYS.progress)) ?? {}
}

async function writeProgressMap(map: ProgressMap): Promise<void> {
  await store.setItem(KEYS.progress, map)
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export async function registerUser(
  name: string,
  email: string,
  passwordDemo: string,
): Promise<User> {
  const users = await readUsers()
  const em = normalizeEmail(email)
  if (users.some((u) => normalizeEmail(u.email) === em)) {
    throw new Error('Šiuo el. paštu paskyra jau egzistuoja.')
  }

  const user: User = {
    id: nanoid(),
    name: name.trim(),
    email: em,
    passwordDemo,
    createdAt: new Date().toISOString(),
  }

  users.push(user)
  await writeUsers(users)
  await writeSession({ userId: user.id })

  const profiles = await readProfiles()
  profiles[user.id] = {
    experienceLevel: 'beginner',
    interests: [],
    completedOnboarding: false,
  }
  await writeProfiles(profiles)

  const progressMap = await readProgressMap()
  progressMap[user.id] = emptyProgress()
  await writeProgressMap(progressMap)

  return user
}

export async function loginUser(
  email: string,
  passwordDemo: string,
): Promise<User> {
  const users = await readUsers()
  const em = normalizeEmail(email)
  const user = users.find((u) => normalizeEmail(u.email) === em)

  if (!user || user.passwordDemo !== passwordDemo) {
    throw new Error('Neteisingas el. paštas arba slaptažodis.')
  }

  await writeSession({ userId: user.id })
  return user
}

export async function logoutUser(): Promise<void> {
  await writeSession(null)
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await readSession()
  if (!session) return null
  const users = await readUsers()
  return users.find((u) => u.id === session.userId) ?? null
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  const user = await getCurrentUser()
  if (!user) throw new Error('Neprisijungęs vartotojas.')

  const profiles = await readProfiles()
  profiles[user.id] = profile
  await writeProfiles(profiles)
}

export async function getUserProfile(): Promise<UserProfile | null> {
  const user = await getCurrentUser()
  if (!user) return null
  const profiles = await readProfiles()
  return profiles[user.id] ?? null
}

export async function getProgress(): Promise<UserProgress> {
  const user = await getCurrentUser()
  if (!user) return emptyProgress()

  const progressMap = await readProgressMap()
  return progressMap[user.id] ?? emptyProgress()
}

export async function updateProgress(
  updater: (prev: UserProgress) => UserProgress,
): Promise<UserProgress> {
  const user = await getCurrentUser()
  if (!user) throw new Error('Neprisijungęs vartotojas.')

  const progressMap = await readProgressMap()
  const prev = progressMap[user.id] ?? emptyProgress()
  const next = updater(prev)
  progressMap[user.id] = next
  await writeProgressMap(progressMap)
  return next
}

function uniquePush(list: string[], id: string): string[] {
  if (list.includes(id)) return list
  return [...list, id]
}

export async function saveProject(projectId: string): Promise<UserProgress> {
  return updateProgress((p) => ({
    ...p,
    savedProjectIds: uniquePush(p.savedProjectIds, projectId),
  }))
}

export async function unsaveProject(projectId: string): Promise<UserProgress> {
  return updateProgress((p) => ({
    ...p,
    savedProjectIds: p.savedProjectIds.filter((id) => id !== projectId),
  }))
}

export async function savePrompt(entry: {
  projectId: string
  projectTitle: string
  promptText: string
}): Promise<UserProgress> {
  return updateProgress((p) => {
    const newItem: SavedPromptEntry = {
      id: nanoid(),
      projectId: entry.projectId,
      projectTitle: entry.projectTitle,
      promptText: entry.promptText,
      savedAt: new Date().toISOString(),
    }

    const withoutDup = p.savedPrompts.filter(
      (s) => s.projectId !== entry.projectId,
    )

    return {
      ...p,
      savedPrompts: [newItem, ...withoutDup],
    }
  })
}

export async function removeSavedPrompt(
  savedPromptId: string,
): Promise<UserProgress> {
  return updateProgress((p) => ({
    ...p,
    savedPrompts: p.savedPrompts.filter((s) => s.id !== savedPromptId),
  }))
}

export async function markProjectStarted(
  projectId: string,
): Promise<UserProgress> {
  return updateProgress((p) => ({
    ...p,
    startedProjectIds: uniquePush(p.startedProjectIds, projectId),
    completedProjectIds: p.completedProjectIds.filter((id) => id !== projectId),
  }))
}

export async function markProjectCompleted(
  projectId: string,
): Promise<UserProgress> {
  return updateProgress((p) => ({
    ...p,
    startedProjectIds: uniquePush(p.startedProjectIds, projectId),
    completedProjectIds: uniquePush(p.completedProjectIds, projectId),
  }))
}

export async function toggleProjectStep(
  projectId: string,
  stepIndex: number,
): Promise<UserProgress> {
  const key = String(stepIndex)

  return updateProgress((p) => {
    const current = p.completedStepsByProjectId[projectId] ?? []
    const has = current.includes(key)
    const nextList = has
      ? current.filter((x) => x !== key)
      : [...current, key]

    return {
      ...p,
      completedStepsByProjectId: {
        ...p.completedStepsByProjectId,
        [projectId]: nextList,
      },
    }
  })
}

export const DEMO_AUTH = {
  email: 'demo@cursor-quest-lab.local',
  password: 'demo123',
  displayName: 'Demo studentas',
} as const

const defaultDemoProfile: UserProfile = {
  experienceLevel: 'intermediate',
  interests: ['frontend', 'products', 'automation'],
  completedOnboarding: true,
}

/**
 * Sukuria fiksuotą demo paskyrą (pirmą kartą) arba prisijungia prie jos
 * ir užtikrina, kad onboarding būtų užbaigtas – galima iškart eiti į laboratoriją.
 */
export async function loginOrSeedDemoUser(): Promise<void> {
  const users = await readUsers()
  const em = normalizeEmail(DEMO_AUTH.email)
  const already = users.some((u) => normalizeEmail(u.email) === em)

  if (!already) {
    await registerUser(
      DEMO_AUTH.displayName,
      DEMO_AUTH.email,
      DEMO_AUTH.password,
    )
    await saveUserProfile(defaultDemoProfile)
    return
  }

  await loginUser(DEMO_AUTH.email, DEMO_AUTH.password)
  const prof = await getUserProfile()
  if (!prof?.completedOnboarding) {
    await saveUserProfile({
      experienceLevel:
        prof?.experienceLevel ?? defaultDemoProfile.experienceLevel,
      interests:
        prof?.interests && prof.interests.length > 0
          ? prof.interests
          : defaultDemoProfile.interests,
      completedOnboarding: true,
    })
  }
}
