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
                    route(":topicName", "routes/protected_routes/topics/topic/view.tsx", [
                        ...prefix("posts", [
                            index("routes/protected_routes/topics/topic/posts/list.tsx"),
                            route("new", "routes/protected_routes/topics/topic/posts/new.tsx"),
                            ...prefix(":postID", [
                                index("routes/protected_routes/topics/topic/posts/view.tsx"),
                                route("edit", "routes/protected_routes/topics/topic/posts/edit.tsx"),
                                route("delete", "routes/protected_routes/topics/topic/posts/delete.tsx"),
                                route("upvote", "routes/protected_routes/topics/topic/posts/upvote.tsx"),
                                route("downvote", "routes/protected_routes/topics/topic/posts/downvote.tsx"),
                                route("remove-upvote", "routes/protected_routes/topics/topic/posts/remove-upvote.tsx"),
                                route("remove-downvote", "routes/protected_routes/topics/topic/posts/remove-downvote.tsx"),
                            ])
                        ]),
                        route("edit", "routes/protected_routes/topics/topic/edit.tsx"),
                        route("followers", "routes/protected_routes/topics/topic/followers.tsx"),
                        ...prefix("moderators", [
                            index("routes/protected_routes/topics/topic/moderators/list.tsx"),
                            route("delete", "routes/protected_routes/topics/topic/moderators/delete.tsx"),
                            route("edit", "routes/protected_routes/topics/topic/moderators/edit.tsx"),
                            route("new", "routes/protected_routes/topics/topic/moderators/new.tsx"),
                        ])
                    ]),
                ]),
                route("users/:username", "routes/protected_routes/user-profile.tsx"),
                ...prefix("account", [
                    index("routes/protected_routes/account/home.tsx"),
                    route("change-password", "routes/protected_routes/account/change-password.tsx"),
                ])
            ]
        ),

        // public routes
        ...prefix("auth", [
            route("sign-up", "routes/auth/sign-up.tsx"),
            route("sign-in", "routes/auth/sign-in.tsx"),
        ]),
    ])

] satisfies RouteConfig;
