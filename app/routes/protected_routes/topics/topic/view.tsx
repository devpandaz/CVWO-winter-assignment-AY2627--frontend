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
import { useUserCanModerate } from "./moderators/hooks";
import { topicContext } from "./context";

// Client-side middleware
const setTopicContextMiddleware: Route.ClientMiddlewareFunction = async (
  { context, params },
  next,
) => {
  const topic = await fetchResource<Topic>("get", `/topics/${params.topicName}`);
  context.set(topicContext, topic as Topic);
};

export const clientMiddleware: Route.ClientMiddlewareFunction[] = [
  setTopicContextMiddleware,
];

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  return context.get(topicContext);
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export async function clientAction({ params }: Route.ClientActionArgs) {
  try {
    await fetchResource("post", `/topics/${params.topicName}/toggle-follow`, {});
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

  const basePath = `/topics/${params.topicName}`;

  const userCanModerate = useUserCanModerate(topic.moderationsByCurrentUser);

  return (
    <>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h5" component="div">
            {topic.name}
          </Typography>
          <Typography variant="h6" component="div">
            {topic.displayName}
          </Typography>
          <Typography sx={{ color: "text.secondary", whiteSpace:"pre-wrap" }}>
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
