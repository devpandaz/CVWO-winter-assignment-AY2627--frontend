import { Outlet, redirect } from "react-router";
import type { Route } from "./+types/layout";
import { store } from "~/store";
import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { updateAccessToken } from "~/features/user/userSlice";

export default function Layout() {
  return (
    <div>
        <p>the global layout</p>
      <Outlet />
    </div>
  );
}
