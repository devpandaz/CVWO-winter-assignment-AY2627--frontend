import React, { useEffect, useRef } from "react";
import Typography from "@mui/material/Typography";
import type { Comment, Post } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/view";
import { Box, Button, Card, Stack } from "@mui/material";
import { useSearchParams } from "react-router";
import { topicContext } from "../../context";
// Adds support for English language.
import "react-time-ago/locale/en";
import {
  CommentCard,
  NewComment,
  PostCardContent,
} from "../../../../../../components/post-and-comments";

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

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return;

  const { post, topic } = loaderData;

  return [
    { title: `${post.title} - ${topic.displayName}` },
    {
      name: "description",
      content: `${post.title} - ${topic.displayName}`,
    },
  ];
}

export default function Post({
  loaderData,
  params,
  actionData,
}: Route.ComponentProps) {
  const { post, topic, listCommentsResult } = loaderData;

  const [replying, setReplying] = React.useState(false);

  const [searchParams] = useSearchParams();
  const viewCommentID = searchParams.get("viewCommentID");
  const replyCommentID = searchParams.get("replyCommentID");
  const editCommentID = searchParams.get("editCommentID");

  let focusCommentID: number | null;
  if (viewCommentID !== null) {
    focusCommentID = Number(viewCommentID);
  } else if (replyCommentID !== null) {
    focusCommentID = Number(replyCommentID);
  } else if (editCommentID !== null) {
    focusCommentID = Number(editCommentID);
  }

  const focusCommentRef = React.useRef<{
    divRef: React.RefObject<HTMLDivElement | null>;
    triggerReply: () => void;
    triggerEdit: () => void;
  }>(null);

  useEffect(() => {
    if (focusCommentRef.current) {
      // console.log(focusCommentRef.current);
      (
        focusCommentRef.current?.divRef.current
          ?.firstElementChild as HTMLDivElement
      ).style.borderColor = "red";
      (
        focusCommentRef.current?.divRef.current
          ?.firstElementChild as HTMLDivElement
      ).style.borderWidth = "2px";

      if (replyCommentID !== null) {
        // reply comment
        focusCommentRef.current.triggerReply();
      } else if (editCommentID !== null) {
        // edit comment
        focusCommentRef.current.triggerEdit();
      } else {
        // view comment
        focusCommentRef.current.divRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, []);

  return (
    <Stack spacing={2} sx={{ mb: 2 }}>
      <Card variant="outlined">
        <PostCardContent post={post} topic={topic} inView="topic" />
      </Card>
      <Box>
        {!replying ? (
          <Button
            variant="contained"
            onClick={() => {
              setReplying(true);
            }}
            // sx={{width: "100%"}}
          >
            Join the conversation
          </Button>
        ) : (
          <NewComment setReplying={setReplying} post={post} />
        )}
      </Box>
      <Box>
        <Typography variant="subtitle1" gutterBottom>
          {listCommentsResult.count == 0
            ? "No comments yet."
            : `${listCommentsResult.count} comments`}
        </Typography>
        {listCommentsResult.comments.map((comment) => (
          <CommentCard
            key={comment.ID}
            focusCommentRef={focusCommentRef}
            focusCommentID={focusCommentID}
            post={post}
            topic={topic}
            comment={comment}
            inView="post"
          />
        ))}
      </Box>
    </Stack>
  );
}
