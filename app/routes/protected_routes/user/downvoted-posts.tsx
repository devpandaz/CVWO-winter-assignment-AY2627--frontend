import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/downvoted-posts";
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
