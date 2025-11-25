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