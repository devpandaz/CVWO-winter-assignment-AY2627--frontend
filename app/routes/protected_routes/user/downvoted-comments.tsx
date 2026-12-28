import { API_BASE_URL } from "~/lib/constants";
import type { Route } from "./+types/downvoted-comments";
import axios, { type AxiosResponse } from "axios";
import { Form, Link, redirect, useFetcher } from "react-router";
import { fetchResource, refreshAccessToken } from "~/lib/utils";
import { signOut, updateAccessToken } from "~/features/user/userSlice";
import { Box, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import type { Comment, Post, Topic } from "~/lib/types";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import { CommentCard, PostCard } from "~/components/post-and-comments";
import { store } from "~/store";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.username != store.getState().user?.username) {
    return redirect("/topics")
  }
  const downvotedComments = await fetchResource<Comment[]>(
    "get",
    `/user/${params.username}/downvoted-comments`,
  );
  return downvotedComments as Comment[];
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Comments({
  loaderData: downvotedComments,
  params,
}: Route.ComponentProps) {

  return (
    <>
      {downvotedComments.length == 0 && <p>You haven't downvoted any comments yet. </p>}
      {downvotedComments.map((comment) => (
        <CommentCard post={comment.post} topic={comment.topic} comment={comment} inView="profile" />
      ))}
    </>
  );
}
