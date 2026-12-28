
import type { Route } from "./+types/delete";

import axios from "axios";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {
  try {
    await fetchResource(
      "post",
      `/topics/${params.topicName}/posts/${params.postID}/comments/${params.commentID}/delete`,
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
