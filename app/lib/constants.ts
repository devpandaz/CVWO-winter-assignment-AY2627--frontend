import type { Permission } from "./types"

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export const MODERATOR_PERMISSIONS: Permission[] = [
    { name: "Everything", description: "Full access including the ability to manage moderator access and permissions. " },
    // { name: "Followers", description: "Remove and ban followers. " },
    { name: "Config", description: "Manage topic look and feel. " },
    { name: "Posts & Comments", description: "Take action on content. " },
]