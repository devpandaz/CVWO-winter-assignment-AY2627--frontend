import type { User } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { SnackbarCloseReason } from "@mui/material/Snackbar";
import Snackbar from "@mui/material/Snackbar";
import type { Route } from "./+types/profile";
import { Box, Button, Card, Stack, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { Link, Outlet } from "react-router";
import { userContext } from "../topics/topic/context";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useAppSelector } from "~/hooks";
import { useState } from "react";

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

  // console.log(matches);
  const currentTab = matches[matches.length - 1]?.pathname;

  const currentUser = useAppSelector((state) => state.user);

  // own profile: can view everything
  // not own profile: can only view posts & comments
  const isOwnProfile = currentUser?.username == user.name;

  const [copiedProfileURLSnackbarOpen, setCopiedProfileURLSnackbarOpen] =
    useState(false);
  const handleCloseCopiedCommentURLSnackbar = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setCopiedProfileURLSnackbarOpen(false);
  };

  return (
    <>
      <Card variant="outlined" sx={{ mt: 2 }}>
        <CardContent>
          <Stack direction="row" spacing={2}>
            <Typography variant="h6">
              Username: {user.name}
              {isOwnProfile && " (you)"}
            </Typography>
            <Box>
              <Button
                size="small"
                onClick={async (e) => {
                  // e.stopPropagation();
                  await navigator.clipboard.writeText(
                    `${window.location.origin}/user/${user.name}/posts`,
                  );
                  setCopiedProfileURLSnackbarOpen(true);
                }}
              >
                Copy Profile Link
              </Button>
              <Snackbar
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                open={copiedProfileURLSnackbarOpen}
                autoHideDuration={5000}
                onClose={handleCloseCopiedCommentURLSnackbar}
                message="Copied profile URL to clipboard."
              />
            </Box>
          </Stack>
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
