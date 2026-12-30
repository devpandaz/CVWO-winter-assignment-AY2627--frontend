import type { Route } from "./+types/list";
import { Link } from "react-router";
import { fetchResource } from "~/lib/utils";
import { Box, Card, Stack, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import type { Topic } from "~/lib/types";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import CardActionArea from "@mui/material/CardActionArea";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const topics = await fetchResource<Topic[]>("get", "/topics");
  return topics;
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Topics({ loaderData: topics }: Route.ComponentProps) {
  return (
    <>
      <title>Topics</title>
      <meta property="og:title" content="Topics" />

      <Stack spacing={2} sx={{ mt: 2 }}>
        {topics.map((topic) => (
          <Card key={topic.name} variant="outlined">
            <CardActionArea component={Link} to={`/topics/${topic.name}/posts`}>
              <CardContent>
                <Typography variant="h5">{topic.name}</Typography>
                <Typography sx={{ color: "text.secondary" }}>
                  {topic.description}
                </Typography>
                {/* {topic.moderationsByCurrentUser === null &&
              // only non-moderators (normal users) can follow topic
                (topic.followedByCurrentUser ? "Following" : "Not following")} */}
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Stack>

      <Fab
        component={Link}
        to="/topics/new"
        variant="extended"
        color="primary"
        sx={{ position: "fixed", bottom: 30, right: 30 }}
      >
        <AddIcon sx={{ mr: 1 }} />
        New Topic
      </Fab>
    </>
  );
}
