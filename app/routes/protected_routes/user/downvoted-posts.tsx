import type { Route } from "./+types/downvoted-posts";
import { redirect, useNavigate } from "react-router";
import { fetchResource } from "~/lib/utils";
import { Box, Card, Typography } from "@mui/material";
import type { Post } from "~/lib/types";
import { PostCardContent } from "~/components/post-and-comments";
import { store } from "~/store";
import CardActionArea from "@mui/material/CardActionArea";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.username != store.getState().user?.username) {
    return redirect("/topics");
  }
  const downvotedPosts = await fetchResource<Post[]>(
    "get",
    `/user/${params.username}/downvoted-posts`,
  );
  return downvotedPosts as Post[];
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const currentUser = store.getState().user!

  return [
    { title: `Downvoted Posts - ${currentUser.username}` },
    {
      name: "description",
      content: `Downvoted Posts - ${currentUser.username}`,
    },
  ];
}

export default function DownvotedPosts({
  loaderData: downvotedPosts,
  params,
}: Route.ComponentProps) {
  const navigate = useNavigate();
  return (
    <>
      {downvotedPosts.length == 0 && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          You haven't downvoted any posts yet.{" "}
        </Typography>
      )}
      {downvotedPosts.map((post) => (
        <Card key={post.ID} variant="outlined">
          <CardActionArea
            // component={Link}
            // to={`/topics/${topic.name}/posts/${post.ID}`}
            onClick={() => {
              navigate(`/topics/${post.topicName}/posts/${post.ID}`);
            }}
          >
            <PostCardContent
              post={post}
              topic={post.topic}
              detailed={false}
              inView="profile"
            />
          </CardActionArea>
        </Card>
      ))}
    </>
  );
}
