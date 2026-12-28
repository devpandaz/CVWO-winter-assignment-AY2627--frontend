
import type { Route } from "./+types/remove-upvote";

import axios from "axios";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {
  try {
    await fetchResource(
      "post",
      `/topics/${params.topicName}/posts/${params.postID}/comments/${params.commentID}/remove-upvote`,
      {},
    );
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
