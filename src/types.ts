export interface AuthData {
    email: string
    password: string
}

export interface LocalStorageEntry {
    authorized: boolean
    email: string
    role: string | undefined
}

export interface Interview {
    id: number
    title: string
    date: number
    status: "Done" | "Scheduled"
    score?: number
}

export interface RootLoaderData {
    userData: LocalStorageEntry,
    interviewsPromise: Promise<Interview[]>
}

export interface Skill {
    name: string
    score?: number
    advice?: string
    target?: number
}

export type InterviewDetails = Interview & {skills: Skill[]}

export interface InterviewLoaderData {
    detailsPromise: Promise<undefined | InterviewDetails>
}

export interface SkillsLoaderData {
    skillsPromise: Promise<Skill[]>
}