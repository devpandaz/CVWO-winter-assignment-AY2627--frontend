import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Link, redirect } from "react-router";
import type { TopicModerator as TopicModeratorType } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import { store } from "~/store";
import type { Route } from "./+types/moderating-topics";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.username != store.getState().user?.username) {
    return redirect("/topics");
  }
  const moderatingTopics = await fetchResource<TopicModeratorType[]>(
    "get",
    `/user/${params.username}/moderating-topics`,
  );

  return moderatingTopics as TopicModeratorType[];
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const currentUser = store.getState().user!

  return [
    { title: `Moderating Topics - ${currentUser.username}` },
    {
      name: "description",
      content: `Moderating Topics - ${currentUser.username}`,
    },
  ];
}

export default function ModeratingTopics({
  loaderData: moderatingTopics,
  params,
}: Route.ComponentProps) {

  // console.log(moderatingTopics);

  return (
    <>
      {moderatingTopics.length == 0 && (
        <Typography variant="body1" sx={{mt: 2}}>You are not moderating any topics.</Typography>
      )}
      {moderatingTopics.map((moderatingTopic, i) => (
        <Card key={i}>
          <CardActionArea
            component={Link}
            to={`/topics/${moderatingTopic.topic.name}/posts`}
          >
            <CardContent>
              <Typography variant="h5">{moderatingTopic.topic.name}</Typography>
              <Typography variant="subtitle1">{moderatingTopic.topic.displayName}</Typography>
              <Typography variant="body1" sx={{ color: "text.secondary" }}>
                {moderatingTopic.permissions.map((p) => p.name).join(", ")}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </>
  );
}
