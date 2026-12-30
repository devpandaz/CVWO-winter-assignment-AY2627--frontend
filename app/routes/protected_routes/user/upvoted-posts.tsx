import type { Route } from "./+types/upvoted-posts";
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
  const upvotedPosts = await fetchResource<Post[]>(
    "get",
    `/user/${params.username}/upvoted-posts`,
  );
  return upvotedPosts as Post[];
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const currentUser = store.getState().user!

  return [
    { title: `Upvoted Posts - ${currentUser.username}` },
    {
      name: "description",
      content: `Upvoted Posts - ${currentUser.username}`,
    },
  ];
}

export default function UpvotedPosts({
  loaderData: upvotedPosts,
  params,
}: Route.ComponentProps) {
  const navigate = useNavigate();
  return (
    <>
      {upvotedPosts.length == 0 && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          You haven't upvoted any posts yet.{" "}
        </Typography>
      )}
      {upvotedPosts.map((post) => (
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
