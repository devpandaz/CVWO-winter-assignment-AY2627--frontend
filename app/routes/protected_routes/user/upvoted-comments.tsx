
import type { Route } from "./+types/upvoted-comments";
import { redirect, } from "react-router";
import { fetchResource, } from "~/lib/utils";
import type { Comment, } from "~/lib/types";
import { CommentCard, } from "~/components/post-and-comments";
import { store } from "~/store";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  if (params.username != store.getState().user?.username) {
    return redirect("/topics")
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

export default function Comments({
  loaderData: upvotedComments,
  params,
}: Route.ComponentProps) {

  return (
    <>
      {upvotedComments.length == 0 && <p>You haven't upvoted any comments yet. </p>}
      {upvotedComments.map((comment) => (
        <CommentCard post={comment.post} topic={comment.topic} comment={comment} inView="profile" />
      ))}
    </>
  );
}
