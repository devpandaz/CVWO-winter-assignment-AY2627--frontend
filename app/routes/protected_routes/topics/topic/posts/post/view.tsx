import React from "react";
import type { Comment, Permission, Post, Topic } from "~/lib/types";
import { useAppSelector, useAppDispatch } from "../../../../../../hooks";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import CardActionArea from "@mui/material/CardActionArea";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import IconButton from "@mui/material/IconButton";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/view";
import { Box, Button, ButtonGroup, Card, Typography } from "@mui/material";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { ViewTransition } from "react";
import { Form, Link, NavLink, Outlet, useFetcher } from "react-router";
import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { useUserCanModerate } from "../../moderators/hooks";
import { topicContext } from "../../context";
// Adds support for English language.
import "react-time-ago/locale/en";
import { RichTextReadOnly } from "mui-tiptap";
import useExtensions from "../../../../../../components/wysiwyg/useExtensions";
import ReactTimeAgo from "react-time-ago";
import { ThumbDown, ThumbUp } from "@mui/icons-material";
import { CommentCard, NewComment, PostCard } from "../components";

type ListCommentsResult = { count: number; comments: Comment[] };

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const post = await fetchResource<Post>(
    "get",
    `/topics/${params.topicName}/posts/${params.postID}`,
  );
  const listCommentsResult = await fetchResource<ListCommentsResult>(
    "get",
    `/topics/${params.topicName}/posts/${params.postID}/comments`,
  );
  return {
    topic: context.get(topicContext),
    post: post as Post,
    listCommentsResult: listCommentsResult as ListCommentsResult,
  };
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function ViewPost({
  loaderData,
  params,
  actionData,
}: Route.ComponentProps) {
  const { post, topic, listCommentsResult } = loaderData;

  const [replying, setReplying] = React.useState(false);

  const postIsDeleted = post.userID === null;

  return (
    <>
      <PostCard post={post} topic={topic} />
      <Button
        size="small"
        disabled={postIsDeleted}
        onClick={() => {
          setReplying(true);
        }}
      >
        Join the conversation
      </Button>
      {replying && <NewComment setReplying={setReplying} post={post} />}
      <p>
        {listCommentsResult.count == 0
          ? "No comments yet."
          : `${listCommentsResult.count} comments`}
      </p>
      {listCommentsResult.comments.map((comment) => (
        <CommentCard post={post} topic={topic} comment={comment} />
      ))}
    </>
  );
}
