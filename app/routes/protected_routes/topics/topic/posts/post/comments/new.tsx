
import type { Route } from "./+types/new";
import { API_BASE_URL } from "~/lib/constants";
import axios from "axios";
import { topicContext } from "../../../context";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let commentBody = formData.get("commentBody");
  let commentPath = formData.get("commentPath");

  const topic = context.get(topicContext);
      console.log(`${API_BASE_URL}/topics/${topic.name}/posts/${params.postID}/comments/new`)

  try {
    await fetchResource(
      "post",
      `/topics/${topic.name}/posts/${params.postID}/comments/new`,
      {
        body: commentBody,
        path: commentPath
      },
    );
    return {success: true}
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
