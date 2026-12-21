export interface Topic {
    name:        string;
    displayName: string;
    description: string;
    createdAt:   Date;
    updatedAt:   Date;
    deletedAt:   null;
    moderators:  null;
    posts:       null;
    followers:   null;
    bannedUsers: null;
}