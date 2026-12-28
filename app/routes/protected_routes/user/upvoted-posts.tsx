
import type { Route } from "./+types/upvoted-posts";
import { redirect, } from "react-router";
import { fetchResource, } from "~/lib/utils";
import { Box, } from "@mui/material";
import type { Post, } from "~/lib/types";
import { PostCard } from "~/components/post-and-comments";
import { store } from "~/store";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.username != store.getState().user?.username) {
    return redirect("/topics")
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

export default function UpvotedPosts({
  loaderData: upvotedPosts,
  params,
}: Route.ComponentProps) {
  return (
    <>
      {upvotedPosts.length == 0 && <p>You haven't upvoted any posts yet. </p>}
      {upvotedPosts.map((post) => (
        <Box key={post.ID} sx={{ minWidth: 275 }}>
          <PostCard post={post} topic={post.topic} detailed={false} inView="profile" />
        </Box>
      ))}
    </>
  );
}
