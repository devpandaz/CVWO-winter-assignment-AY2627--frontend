
import CreateIcon from "@mui/icons-material/Create";
import type { Route } from "./+types/list";
import { Link, } from "react-router";
import { fetchResource, } from "~/lib/utils";
import { Box, } from "@mui/material";
import type { Post, } from "~/lib/types";
import Fab from "@mui/material/Fab";
import { topicContext } from "../context";
import { PostCard } from "../../../../../components/post-and-comments";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const posts = await fetchResource<Post[]>(
    "get",
    `/topics/${params.topicName}/posts`,
  );
  return { posts: posts as Post[], topic: context.get(topicContext) };
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Posts({ loaderData, params }: Route.ComponentProps) {
  const { posts, topic } = loaderData;
  console.log(posts);
  return (
    <>
    {posts.length == 0 && <p>No posts yet. </p>}
      {posts.map((post) => (
        <Box key={post.ID} sx={{ minWidth: 275 }}>
          <PostCard post={post} topic={topic} detailed={false} inView="topic" />
        </Box>
      ))}

      <Fab
        component={Link}
        to={`/topics/${params.topicName}/posts/new`}
        variant="extended"
        color="primary"
        // sx={{ position: "fixed", bottom: 16, right: 16 }}
      >
        <CreateIcon sx={{ mr: 1 }} />
        New Post
      </Fab>
    </>
  );
}
