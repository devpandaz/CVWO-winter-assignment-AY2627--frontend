
import type { Route } from "./+types/edit";

import axios from "axios";
import { topicContext } from "../context";
import { fetchResource } from "~/lib/utils";

export async function clientAction({
  params,
  request,
  context,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let name = formData.get("name");
  let displayName = formData.get("displayName");
  let description = formData.get("description");

  const topicToEdit = context.get(topicContext);

  try {
    await fetchResource("post", `/topics/${topicToEdit.name}/edit`, {
      name: topicToEdit.name,
      displayName,
      description,
    });
    return { success: true };
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}