import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
    layout("routes/layout.tsx", [
    // protected routes
    layout("routes/protected_routes/layout.tsx", // contains client-side auth middleware
        [
            index("routes/protected_routes/home.tsx"),
            route("topics", "routes/protected_routes/topics/all.tsx")
        ]
    ),

    // public routes
    ...prefix("auth", [
        route("sign-up", "routes/auth/sign-up.tsx"),
        route("sign-in", "routes/auth/sign-in.tsx"),
    ]),
    ])

] satisfies RouteConfig;
