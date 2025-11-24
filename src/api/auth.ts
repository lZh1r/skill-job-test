import type { AuthData } from "@/types";

export function mockAuth(values: AuthData): Promise<boolean> {
    return new Promise(resolve => setTimeout(() => {
        resolve(values.password.trim().length >= 3);
    }, 1000));
    
}