import type { Permission, Post, Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/view";
import { Box, Button, ButtonGroup, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";
// import { useUserCanModerate } from "./moderators/hooks";
// import { topicContext } from "./context";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const post = await fetchResource<Post>("get", `/topics/${params.topicName}/posts/${params.postID}`);
  return post
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Topics({
  loaderData: post,
  params,
  actionData,
}: Route.ComponentProps) {
  console.log(post);
  return <p></p>

  const basePath = `/topics/${params.name}`;

  const userCanModerate = useUserCanModerate(post.moderationsByCurrentUser);

  return (
    <>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h5" component="div">
            {post.name}
          </Typography>
          <Typography variant="h6" component="div">
            {post.displayName}
          </Typography>
          <Typography sx={{ color: "text.secondary", whiteSpace:"pre-wrap" }}>
            {post.description}
          </Typography>
          {post.moderationsByCurrentUser === null && (
            // only non-moderators (normal users) can follow topic
            <Form method="post">
              <Button type="submit" size="small">
                {post.followedByCurrentUser ? "Following" : "Follow"}
              </Button>
            </Form>
          )}
        </CardContent>
        <CardActions>
          <ButtonGroup variant="outlined" aria-label="Basic button group">
            <Button component={NavLink} to={`${basePath}/posts`} size="small">
              Posts
            </Button>
            {userCanModerate("Followers") && (
              <Button
                component={NavLink}
                to={`${basePath}/followers`}
                size="small"
              >
                Followers
              </Button>
            )}
            {userCanModerate("Everything") && (
              // only "Everything" permission can manage moderators and their permissions
              <Button
                component={NavLink}
                to={`${basePath}/moderators`}
                size="small"
              >
                Moderators
              </Button>
            )}
            {userCanModerate("Config") && (
              <Button component={NavLink} to={`${basePath}/edit`} size="small">
                Edit Look and Feel
              </Button>
            )}
          </ButtonGroup>
        </CardActions>
      </Card>
      <ViewTransition>
        <Outlet />
      </ViewTransition>
    </>
  );
}
