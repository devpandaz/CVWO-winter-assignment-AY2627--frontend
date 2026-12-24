import type { Permission } from "./types"

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const MODERATOR_PERMISSIONS: Permission[] = [
    { id: 1, name: "Everything", description: "Full access including the ability to manage moderator access and permissions. " },
    { id: 2, name: "Followers", description: "Remove and ban followers. " },
    { id: 3, name: "Config", description: "Manage topic look and feel. " },
    { id: 4, name: "Posts & Comments", description: "Take action on content. " },
]