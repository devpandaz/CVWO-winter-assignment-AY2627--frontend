
import type { Route } from "./+types/comments";
import { fetchResource, } from "~/lib/utils";
import type { Comment, } from "~/lib/types";
import { CommentCard, } from "~/components/post-and-comments";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const comments = await fetchResource<Comment[]>(
    "get",
    `/user/${params.username}/comments`,
  );
  return comments as Comment[];
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Comments({
  loaderData: comments,
  params,
}: Route.ComponentProps) {

  console.log(comments);

  return (
    <>
      {comments.length == 0 && <p>You haven't made any comments yet. </p>}
      {comments.map((comment) => (
        <CommentCard post={comment.post} topic={comment.topic} comment={comment} inView="profile" />
      ))}
    </>
  );
}
