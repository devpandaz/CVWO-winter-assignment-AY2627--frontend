import type { Permission, Topic, User } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/profile";
import { Box, Button, ButtonGroup, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { checkUserCanModerate } from "../topics/topic/moderators/utils";
import { topicContext, userContext } from "../topics/topic/context";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useAppSelector } from "~/hooks";

// Client-side middleware
const setUserContextMiddleware: Route.ClientMiddlewareFunction = async (
  { context, params },
  next,
) => {
  const user = await fetchResource<User>("get", `/user/${params.username}`);
  context.set(userContext, user as User);
};

export const clientMiddleware: Route.ClientMiddlewareFunction[] = [
  setUserContextMiddleware,
];

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  return context.get(userContext);
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Profile({
  loaderData: user,
  params,
  actionData,
  matches,
}: Route.ComponentProps) {
  // console.log(topic);

  const basePath = `/user/${params.username}`;

  console.log(matches);
  const currentTab = matches[matches.length - 1]?.pathname;

  const currentUser = useAppSelector((state) => state.user);

  // own profile: everything
  // not own profile: can only view posts & comments
  const isOwnProfile = currentUser?.username == user.name;

  return (
    <>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h6">Username: {user.name}{isOwnProfile && " (you)"}</Typography>
          {isOwnProfile && (
            // email is private information
            <Typography sx={{ color: "text.secondary" }}>
              Email: {user.email}
            </Typography>
          )}
        </CardContent>
        <CardActions>
          <Tabs value={currentTab} variant="scrollable" scrollButtons="auto">
            <Tab
              label="Posts"
              value={`${basePath}/posts`}
              to={`${basePath}/posts`}
              component={Link}
            />
            <Tab
              label="Comments"
              value={`${basePath}/comments`}
              to={`${basePath}/comments`}
              component={Link}
            />
            {isOwnProfile && (
              <Tab
                label="Upvoted Posts"
                value={`${basePath}/upvoted-posts`}
                to={`${basePath}/upvoted-posts`}
                component={Link}
              />
            )}
            {isOwnProfile && (
              <Tab
                label="Downvoted Posts"
                value={`${basePath}/downvoted-posts`}
                to={`${basePath}/downvoted-posts`}
                component={Link}
              />
            )}
            {isOwnProfile && (
              <Tab
                label="Upvoted Comments"
                value={`${basePath}/upvoted-comments`}
                to={`${basePath}/upvoted-comments`}
                component={Link}
              />
            )}
            {isOwnProfile && (
              <Tab
                label="Downvoted Comments"
                value={`${basePath}/downvoted-comments`}
                to={`${basePath}/downvoted-comments`}
                component={Link}
              />
            )}
            {isOwnProfile && (
              <Tab
                label="Moderating Topics"
                value={`${basePath}/moderating-topics`}
                to={`${basePath}/moderating-topics`}
                component={Link}
              />
            )}
          </Tabs>
        </CardActions>
      </Card>
      {/* <ViewTransition> */}
      <Outlet />
      {/* </ViewTransition> */}
    </>
  );
}
