import type { Permission, Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/view";
import { Box, Button, ButtonGroup, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const topic = await fetchResource<Topic>("get", `/topics/${params.name}`);
  return topic;
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export async function clientAction({ params }: Route.ClientActionArgs) {
  try {
    await fetchResource("post", `/topics/${params.name}/toggle-follow`, {});
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}

export default function Topics({
  loaderData: topic,
  params,
  actionData,
}: Route.ComponentProps) {
  console.log(topic);

  const basePath = `/topics/${params.name}`;

  function canModerate(what: Permission["name"]): boolean {
    if (topic.moderationsByCurrentUser === null) {
      return false;
    }
    if (
      topic.moderationsByCurrentUser.length == 1 &&
      topic.moderationsByCurrentUser[0].name == "Everything"
    ) {
      return true;
    }
    return topic.moderationsByCurrentUser.some((m) => m.name == what);
  }

  return (
    <>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h5" component="div">
            {topic.name}
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            {topic.description}
          </Typography>
          {topic.moderationsByCurrentUser === null && (
            // only non-moderators (normal users) can follow topic
            <Form method="post">
              <Button type="submit" size="small">
                {topic.followedByCurrentUser ? "Following" : "Follow"}
              </Button>
            </Form>
          )}
        </CardContent>
        <CardActions>
          <ButtonGroup variant="outlined" aria-label="Basic button group">
            {canModerate("Posts & Comments") && (
              <Button component={NavLink} to={`${basePath}/posts`} size="small">
                Posts
              </Button>
            )}
            {canModerate("Followers") && (
              <Button
                component={NavLink}
                to={`${basePath}/followers`}
                size="small"
              >
                Followers
              </Button>
            )}
            {canModerate("Everything") && (
              // only "Everything" permission can manage moderators and their permissions
              <Button
                component={NavLink}
                to={`${basePath}/moderators`}
                size="small"
              >
                Moderators
              </Button>
            )}
            {canModerate("Config") && (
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
