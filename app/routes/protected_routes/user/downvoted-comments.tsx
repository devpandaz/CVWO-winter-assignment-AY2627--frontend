import type { Route } from "./+types/downvoted-comments";
import { redirect } from "react-router";
import { fetchResource } from "~/lib/utils";
import type { Comment } from "~/lib/types";
import { CommentCard } from "~/components/post-and-comments";
import { store } from "~/store";
import { Typography } from "@mui/material";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.username != store.getState().user?.username) {
    return redirect("/topics");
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

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const currentUser = store.getState().user!

  return [
    { title: `Downvoted Comments - ${currentUser.username}` },
    {
      name: "description",
      content: `Downvoted Comments - ${currentUser.username}`,
    },
  ];
}

export default function DownvotedComments({
  loaderData: downvotedComments,
  params,
}: Route.ComponentProps) {
  return (
    <>
      {downvotedComments.length == 0 && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          You haven't downvoted any comments yet.{" "}
        </Typography>
      )}
      {downvotedComments.map((comment) => (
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
