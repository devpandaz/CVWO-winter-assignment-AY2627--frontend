export interface Topic {
    name: string;
    displayName: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: null;
    moderators: null;
    posts: null;
    followers: null;
    bannedUsers: null;

    followedByCurrentUser: boolean;

    moderationsByCurrentUser: Permission[] | null
}
export interface Post {

}
export interface Permission {
    id: number,
    name:        "Everything" | "Followers" | "Config" | "Posts & Comments";
    description: string;
}

export interface Moderator {
    user: {ID: number, name: string}
    permissions: Permission[]
}