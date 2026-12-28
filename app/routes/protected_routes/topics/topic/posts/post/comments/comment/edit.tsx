
import type { Route } from "./+types/edit";

import axios from "axios";
import { topicContext } from "../../../../context";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let newCommentBody = formData.get("newCommentBody");

  const topic = context.get(topicContext);

  try {
    await fetchResource(
      "post",
      `/topics/${topic.name}/posts/${params.postID}/comments/${params.commentID}/edit`,
      {
        body: newCommentBody,
      },
    );
    return { success: true };
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
