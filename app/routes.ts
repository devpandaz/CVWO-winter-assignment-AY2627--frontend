import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
    layout("routes/layout.tsx", [
        // protected routes
        layout("routes/protected_routes/layout.tsx", // contains client-side auth middleware
            [
                index("routes/protected_routes/home.tsx"),
                ...prefix("topics", [
                    index("routes/protected_routes/topics/all.tsx"),
                    route("new", "routes/protected_routes/topics/new.tsx"),
                    route(":name", "routes/protected_routes/topics/topic/view.tsx", [
                        route("edit", "routes/protected_routes/topics/topic/edit.tsx"),
                        route("posts", "routes/protected_routes/topics/topic/posts.tsx"),
                        route("followers", "routes/protected_routes/topics/topic/followers.tsx"),
                        ...prefix("moderators", [
                            index("routes/protected_routes/topics/topic/moderators/list.tsx"),
                            route("delete", "routes/protected_routes/topics/topic/moderators/delete.tsx"),
                        ])
                    ]),
                ]),
                route("user/:username", "routes/protected_routes/user-profile.tsx"),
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
