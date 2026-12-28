import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/upvoted-posts";
import axios, { type AxiosResponse } from "axios";
import { Form, Link, redirect, useFetcher } from "react-router";
import { fetchResource, refreshAccessToken } from "~/lib/utils";
import { signOut, updateAccessToken } from "~/features/user/userSlice";
import { Box, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import type { Post, Topic } from "~/lib/types";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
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
