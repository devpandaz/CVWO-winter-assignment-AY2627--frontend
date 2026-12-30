import type { Route } from "./+types/comments";
import { fetchResource } from "~/lib/utils";
import type { Comment } from "~/lib/types";
import { CommentCard } from "~/components/post-and-comments";
import { Typography } from "@mui/material";
import { userContext } from "../topics/topic/context";
import { useAppSelector } from "~/hooks";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const comments = await fetchResource<Comment[]>(
    "get",
    `/user/${params.username}/comments`,
  );
  return {
    comments: comments as Comment[],
    requestedUser: context.get(userContext),
  };
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const {requestedUser} = loaderData

  return [
    { title: `Comments - ${requestedUser.name}` },
    {
      name: "description",
      content: `Comments - ${requestedUser.name}`,
    },
  ];
}

export default function Comments({ loaderData, params }: Route.ComponentProps) {
  const { comments, requestedUser } = loaderData;

  const currentUser = useAppSelector((state) => state.user);

  return (
    <>
      {comments.length == 0 && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          {currentUser?.username == requestedUser.name
            ? "You"
            : requestedUser.name}{" "}
          haven't made any comments yet.{" "}
        </Typography>
      )}
      {comments.map((comment) => (
        <CommentCard
          key={comment.ID}
          post={comment.post}
          topic={comment.topic}
          comment={comment}
          inView="profile"
        />
      ))}
    </>
  );
}
