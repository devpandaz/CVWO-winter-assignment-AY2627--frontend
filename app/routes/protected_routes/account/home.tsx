import { Box, Stack, Typography } from "@mui/material";
import { Link } from "react-router";
import type { User } from "~/lib/types";
import { fetchResource } from "~/lib/utils";
import type { Route } from "./+types/home";
import { store } from "~/store";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const user = (await fetchResource(
    "get",
    `/user/${store.getState().user!.username}`,
  )) as User;
  return user;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const currentUser = store.getState().user!

  return [
    { title: `Account - ${currentUser.username}` },
    {
      name: "description",
      content: `Account - ${currentUser.username}`,
    },
  ];
}

export default function AccountHome({
  loaderData: user,
}: Route.ComponentProps) {
  return (
    <Box sx={{ mt: 2 }}>

      <Typography variant="body1" gutterBottom sx={{fontSize: 20}}>
        Username: {user.name}
      </Typography>
      <Typography variant="body1" gutterBottom sx={{fontSize: 20}}>
        Email: {user.email}
      </Typography>

      <Stack spacing={2} sx={{ fontSize: 20, width: "fit-content" }}>
        <Link to="/account/change-username">Change Username</Link>
        <Link to="/account/change-password">Change Password</Link>
      </Stack>
    </Box>
  );
}
