import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
    layout("routes/layout.tsx", [
        // protected routes
        layout("routes/protected_routes/layout.tsx", // contains client-side auth middleware
            [
                index("routes/protected_routes/home.tsx"),
                ...prefix("topics", [
                    index("routes/protected_routes/topics/list.tsx"),
                    route("new", "routes/protected_routes/topics/new.tsx"),

                    layout("routes/protected_routes/topics/topic/view.tsx", [
                        ...prefix(":topicName", [
                            route("config", "routes/protected_routes/topics/topic/config.tsx", [
                                route("edit", "routes/protected_routes/topics/topic/config/edit.tsx"),
                                route("delete", "routes/protected_routes/topics/topic/config/delete.tsx")
                            ]),
                            ...prefix("posts", [
                                index("routes/protected_routes/topics/topic/posts/list.tsx"),
                                route("new", "routes/protected_routes/topics/topic/posts/new.tsx"),
                                ...prefix(":postID", [
                                    index("routes/protected_routes/topics/topic/posts/post/view.tsx"),
                                    route("edit", "routes/protected_routes/topics/topic/posts/post/edit.tsx"),
                                    route("delete", "routes/protected_routes/topics/topic/posts/post/delete.tsx"),
                                    route("upvote", "routes/protected_routes/topics/topic/posts/post/upvote.tsx"),
                                    route("downvote", "routes/protected_routes/topics/topic/posts/post/downvote.tsx"),
                                    route("remove-upvote", "routes/protected_routes/topics/topic/posts/post/remove-upvote.tsx"),
                                    route("remove-downvote", "routes/protected_routes/topics/topic/posts/post/remove-downvote.tsx"),
                                    ...prefix("comments", [
                                        route("new", "routes/protected_routes/topics/topic/posts/post/comments/new.tsx"),
                                        ...prefix(":commentID", [
                                            route("edit", "routes/protected_routes/topics/topic/posts/post/comments/comment/edit.tsx"),
                                            route("delete", "routes/protected_routes/topics/topic/posts/post/comments/comment/delete.tsx"),
                                            route("upvote", "routes/protected_routes/topics/topic/posts/post/comments/comment/upvote.tsx"),
                                            route("downvote", "routes/protected_routes/topics/topic/posts/post/comments/comment/downvote.tsx"),
                                            route("remove-upvote", "routes/protected_routes/topics/topic/posts/post/comments/comment/remove-upvote.tsx"),
                                            route("remove-downvote", "routes/protected_routes/topics/topic/posts/post/comments/comment/remove-downvote.tsx"),
                                        ])
                                    ])
                                ])
                            ]),
                            // route("followers", "routes/protected_routes/topics/topic/followers.tsx"),
                            ...prefix("moderators", [
                                index("routes/protected_routes/topics/topic/moderators/list.tsx"),
                                route("delete", "routes/protected_routes/topics/topic/moderators/delete.tsx"),
                                route("edit", "routes/protected_routes/topics/topic/moderators/edit.tsx"),
                                route("new", "routes/protected_routes/topics/topic/moderators/new.tsx"),
                            ])
                        ])])
                ]),
                layout("routes/protected_routes/user/profile.tsx", [
                    ...prefix("user/:username", [
                        route("posts", "routes/protected_routes/user/posts.tsx"),
                        route("comments", "routes/protected_routes/user/comments.tsx"),
                        route("upvoted-posts", "routes/protected_routes/user/upvoted-posts.tsx"),
                        route("downvoted-posts", "routes/protected_routes/user/downvoted-posts.tsx"),
                        route("upvoted-comments", "routes/protected_routes/user/upvoted-comments.tsx"),
                        route("downvoted-comments", "routes/protected_routes/user/downvoted-comments.tsx"),
                        route("moderating-topics", "routes/protected_routes/user/moderating-topics.tsx"),
                    ]),
                ]),
                ...prefix("account", [
                    index("routes/protected_routes/account/home.tsx"),
                    route("change-password", "routes/protected_routes/account/change-password.tsx"),
                    route("change-username", "routes/protected_routes/account/change-username.tsx"),
                    route("delete", "routes/protected_routes/account/delete.tsx"),
                ]),
            ]),

        // public routes
        ...prefix("auth", [
            route("sign-up", "routes/auth/sign-up.tsx"),
            route("sign-in", "routes/auth/sign-in.tsx"),
        ]),
    ]
    ),
] satisfies RouteConfig;
