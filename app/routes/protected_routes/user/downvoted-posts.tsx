
import type { Route } from "./+types/downvoted-posts";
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

export default function DownvotedPosts({
  loaderData: downvotedPosts,
  params,
}: Route.ComponentProps) {
  return (
    <>
      {downvotedPosts.length == 0 && <p>You haven't downvoted any posts yet. </p>}
      {downvotedPosts.map((post) => (
        <Box key={post.ID} sx={{ minWidth: 275 }}>
          <PostCard post={post} topic={post.topic} detailed={false} inView="profile" />
        </Box>
      ))}
    </>
  );
}
