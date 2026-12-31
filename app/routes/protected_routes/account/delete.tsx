import type { Permission } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/delete";
import axios from "axios";
import { redirect } from "react-router";
import { API_BASE_URL } from "~/lib/constants";
import { signOut } from "~/features/user/userSlice";
import { store } from "~/store";

export async function clientAction({
  request,
  params,
}: Route.ClientActionArgs) {
  try {
    let formData = await request.formData();

    let password = formData.get("password");

    await fetchResource("post", `/auth/delete-account`, {
      password,
    });

    // == below is same as sign out ==
    // to revoke refresh token from db (if any)
    // and to remove the refresh token cookie stored in browser
    await axios.post(
      `${API_BASE_URL}/auth/sign-out`,
      {},
      {
        withCredentials: true,
      },
    );

    // clear state
    store.dispatch(signOut());

    return redirect("/auth/sign-in");
    // ==
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}
