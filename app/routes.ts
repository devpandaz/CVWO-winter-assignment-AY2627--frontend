import { type RouteConfig, index, prefix, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    ...prefix("auth", [
        route("sign-in", "routes/auth/sign-in.tsx")
    ]),

    route("topics", "routes/topics/all.tsx")
] satisfies RouteConfig;
