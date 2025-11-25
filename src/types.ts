export interface AuthData {
    email: string
    password: string
}

export interface LocalStorageEntry {
    authorized: boolean
    email: string
    role: string | undefined
}