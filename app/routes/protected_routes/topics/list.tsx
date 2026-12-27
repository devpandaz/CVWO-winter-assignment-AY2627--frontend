import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/list";
import axios, { type AxiosResponse } from "axios";
import { Form, Link, redirect, useFetcher } from "react-router";
import { fetchResource, refreshAccessToken } from "~/lib/utils";
import { signOut, updateAccessToken } from "~/features/user/userSlice";
import { Box, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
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
              {topic.moderationsByCurrentUser === null &&
              // only non-moderators (normal users) can follow topic
                (topic.followedByCurrentUser ? "Following" : "Not following")}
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
