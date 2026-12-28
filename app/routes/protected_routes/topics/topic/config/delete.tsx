
import { redirect } from "react-router";
import type { Route } from "./+types/delete";

import axios from "axios";
import { topicContext } from "../context";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  const topicToEdit = context.get(topicContext);

  try {
    await fetchResource("post", `/topics/${topicToEdit.name}/delete`, {});

    return redirect("/topics");

  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
