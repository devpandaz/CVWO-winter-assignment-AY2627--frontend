import type { Permission, } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/delete";
import axios from "axios";
import type { PermissionsCheckboxState } from "../../../../../components/moderator";

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {
  try {
    let formData = await request.formData();

    let moderatorUID = Number(formData.get("moderatorUID"));
    formData.delete("moderatorUID");

    const checkboxStates: PermissionsCheckboxState = {
      Everything: false,
      // Followers: false,
      Config: false,
      "Posts & Comments": false,
    };
    formData.forEach((_, permissionName, __) => {
      checkboxStates[permissionName as Permission["name"]] = true;
    });

    await fetchResource("post", `/topics/${params.topicName}/moderators/edit`, {
      uid: moderatorUID,
      checkboxStates,
    });
    return {success: true}
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
