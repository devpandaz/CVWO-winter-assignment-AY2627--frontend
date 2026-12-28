
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/delete";
import axios from "axios";

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {
  try {
    let formData = await request.formData();
    let moderatorUID = Number(formData.get("moderatorUID"));
    await fetchResource("post", `/topics/${params.topicName}/moderators/delete`, {uid: moderatorUID});

  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}