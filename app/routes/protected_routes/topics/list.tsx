
import type { Route } from "./+types/list";
import { Link, } from "react-router";
import { fetchResource, } from "~/lib/utils";
import { Box, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import type { Topic } from "~/lib/types";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const topics = await fetchResource<Topic[]>("get", "/topics");
  return topics;
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Topics({ loaderData: topics }: Route.ComponentProps) {
  console.log(topics);
  return (
    <>
      {topics.map((topic) => (
        <Box key={topic.name} sx={{ minWidth: 275 }}>
          <Card variant="outlined">
            <CardContent>
              <Typography
                variant="h5"
                component={Link}
                to={`/topics/${topic.name}/posts`}
              >
                {topic.name}
              </Typography>
              <Typography sx={{ color: "text.secondary" }}>
                {topic.description}
              </Typography>
              {/* {topic.moderationsByCurrentUser === null &&
              // only non-moderators (normal users) can follow topic
                (topic.followedByCurrentUser ? "Following" : "Not following")} */}
            </CardContent>
          </Card>
        </Box>
      ))}

      <Fab
        component={Link}
        to="/topics/new"
        variant="extended"
        color="primary"
        // sx={{ position: "fixed", bottom: 16, right: 16 }}
      >
        <AddIcon sx={{ mr: 1 }} />
        New Topic
      </Fab>
    </>
  );
}
