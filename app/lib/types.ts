export interface User {
    ID: number, name: string
}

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
    ID: number;
    CreatedAt: Date;
    UpdatedAt: Date;
    DeletedAt: null;
    title: string;
    body: string;
    upvotes: number;
    topicName: string;
    userID: number;
    Comments: null;
    user: User
    upvotedByCurrentUser: boolean | null // true for up, false for down, or nil for neither (didnt vote)
}


export interface Comment {
    ID:                   number;
    CreatedAt:            Date;
    UpdatedAt:            Date;
    path:                 string;
    body:                 string;
    upvotes:              number;
    Pinned:               boolean;
    userID:               number;
    user:                 User;
    postID:               number;
    upvotedByCurrentUser: boolean | null; // true for up, false for down, or nil for neither (didnt vote)
    
    replies: Comment[]
}

export interface Moderator {
    user: User
    permissions: Permission[]
}
export interface Permission {
    id: number,
    name: "Everything" | "Followers" | "Config" | "Posts & Comments";
    description: string;
}