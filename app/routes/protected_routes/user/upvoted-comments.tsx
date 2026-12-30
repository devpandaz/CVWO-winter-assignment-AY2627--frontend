import type { Route } from "./+types/upvoted-comments";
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
  const upvotedComments = await fetchResource<Comment[]>(
    "get",
    `/user/${params.username}/upvoted-comments`,
  );
  return upvotedComments as Comment[];
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const currentUser = store.getState().user!

  return [
    { title: `Upvoted Comments - ${currentUser.username}` },
    {
      name: "description",
      content: `Upvoted Comments - ${currentUser.username}`,
    },
  ];
}

export default function UpvotedComments({
  loaderData: upvotedComments,
  params,
}: Route.ComponentProps) {
  return (
    <>
      {upvotedComments.length == 0 && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          You haven't upvoted any comments yet.{" "}
        </Typography>
      )}
      {upvotedComments.map((comment) => (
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
