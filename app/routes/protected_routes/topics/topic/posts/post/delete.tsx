
import { redirect, } from "react-router";
import type { Route } from "./+types/delete";

import axios from "axios";
import { store } from "~/store";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {

  try {
    let formData = await request.formData();
    let fromPath = formData.get("fromPath") as string

    await fetchResource(
      "post",
      `/topics/${params.topicName}/posts/${params.postID}/delete`,
      {},
    );

    if (fromPath.includes("topic")) {
      // we came from topic view, redirect back to list of posts for that topic after deleting
      return redirect(`/topics/${params.topicName}/posts`);
    } else {
      // we came from profile view (i.e. created/upvoted/downvoted posts), redirect back to list of posts for that user profile
      return redirect(`/user/${store.getState().user?.username}/${fromPath.slice(fromPath.lastIndexOf("/"))}`);
    }
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
