import React, { useEffect } from "react";
import type { Comment, Post, } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/view";
import { Button, } from "@mui/material";
import {
  useSearchParams,
} from "react-router";
import { topicContext } from "../../context";
// Adds support for English language.
import "react-time-ago/locale/en";
import {
  CommentCard,
  NewComment,
  PostCard,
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

export default function ViewPost({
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
      console.log(focusCommentRef.current);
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
    <>
      <PostCard post={post} topic={topic} inView="topic" />
      <Button
        size="small"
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
        <CommentCard
          focusCommentRef={focusCommentRef}
          focusCommentID={focusCommentID}
          post={post}
          topic={topic}
          comment={comment}
          inView="post"
        />
      ))}
    </>
  );
}
