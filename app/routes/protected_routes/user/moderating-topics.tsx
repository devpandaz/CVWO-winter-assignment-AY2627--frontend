import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Link, redirect } from "react-router";
import type {
  TopicModerator as TopicModeratorType
} from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import { store } from "~/store";
import type { Route } from "./+types/moderating-topics";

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

export default function Posts({
  loaderData: moderatingTopics,
  params,
}: Route.ComponentProps) {

  console.log(moderatingTopics)

  return (
    <>
      {moderatingTopics.length == 0 && (
        <p>You are not moderating any topics. </p>
      )}
      <List>
        {moderatingTopics.map((moderatingTopic) => (
          <ListItem component={Link} to={`/topics/${moderatingTopic.topic.name}`}>
            <ListItemText
              primary={moderatingTopic.topic.name}
              secondary={moderatingTopic.permissions
                .map((p) => p.name)
                .join(", ")}
            />
          </ListItem>
        ))}
      </List>
    </>
  );
}
