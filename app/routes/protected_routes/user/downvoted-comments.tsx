
import type { Route } from "./+types/downvoted-comments";
import { redirect, } from "react-router";
import { fetchResource, } from "~/lib/utils";
import type { Comment, } from "~/lib/types";
import { CommentCard, } from "~/components/post-and-comments";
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
