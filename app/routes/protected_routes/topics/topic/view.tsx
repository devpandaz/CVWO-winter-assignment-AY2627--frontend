import type { Topic } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/view";
import Tab from "@mui/material/Tab";
import { Button, ButtonGroup, Card, Typography } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { Link, NavLink, Outlet } from "react-router";
import axios from "axios";
import { checkUserCanModerate } from "./moderators/utils";
import { topicContext } from "./context";

// Client-side middleware
const setTopicContextMiddleware: Route.ClientMiddlewareFunction = async (
  { context, params },
  next,
) => {
  const topic = await fetchResource<Topic>(
    "get",
    `/topics/${params.topicName}`,
  );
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

// export async function clientAction({ params }: Route.ClientActionArgs) {
//   try {
//     await fetchResource(
//       "post",
//       `/topics/${params.topicName}/toggle-follow`,
//       {},
//     );
//   } catch (error) {
//     if (axios.isAxiosError<{ status: string; error: string }>(error)) {
//       return { error: error.response?.data.error };
//     } else {
//       throw error;
//     }
//   }
// }

export default function Topic({
  loaderData: topic,
  params,
  actionData,
  matches,
}: Route.ComponentProps) {
  // console.log(topic);

  const basePath = `/topics/${params.topicName}`;

  const userCanModerate = checkUserCanModerate(topic.moderationsByCurrentUser);

  const currentTab = matches[matches.length - 1]?.pathname;

  return (
    <>
      <Card variant="outlined" sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="h6">{topic.displayName}</Typography>
          <Typography sx={{ color: "text.secondary" }}>
            {topic.description}
          </Typography>
          {/* {topic.moderationsByCurrentUser === null && (
            // only non-moderators (normal users) can follow topic
            <Form method="post">
              <Button type="submit" size="small">
                {topic.followedByCurrentUser ? "Following" : "Follow"}
              </Button>
            </Form>
          )} */}
        </CardContent>
        <CardActions>
          <Tabs value={currentTab} variant="scrollable" scrollButtons="auto">
            <Tab
              label="Posts"
              value={`${basePath}/posts`}
              to={`${basePath}/posts`}
              component={Link}
            />
            {/* {userCanModerate("Followers") && (
              <Tab
                label="Followers"
                value={`${basePath}/followers`}
                to={`${basePath}/followers`}
                component={Link}
              />
            )} */}
            {userCanModerate("Everything") && (
              // only "Everything" permission can manage moderators and their permissions
              <Tab
                label="Moderators"
                value={`${basePath}/moderators`}
                to={`${basePath}/moderators`}
                component={Link}
              />
            )}
            {userCanModerate("Config") && (
              <Tab
                label="Configure Topic"
                value={`${basePath}/config`}
                to={`${basePath}/config`}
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
