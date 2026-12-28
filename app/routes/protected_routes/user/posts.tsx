
import type { Route } from "./+types/posts";
import { fetchResource, } from "~/lib/utils";
import { Box, } from "@mui/material";
import type { Post, } from "~/lib/types";
import { PostCard } from "~/components/post-and-comments";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const posts = await fetchResource<Post[]>(
    "get",
    `/user/${params.username}/posts`,
  );
  return posts as Post[];
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Posts({
  loaderData: posts,
  params,
}: Route.ComponentProps) {
  console.log(posts);
  return (
    <>
      {posts.length == 0 && <p>You haven't made any posts yet. </p>}
      {posts.map((post) => (
        <Box key={post.ID} sx={{ minWidth: 275 }}>
          <PostCard post={post} topic={post.topic} detailed={false} inView="profile" />
        </Box>
      ))}
    </>
  );
}
