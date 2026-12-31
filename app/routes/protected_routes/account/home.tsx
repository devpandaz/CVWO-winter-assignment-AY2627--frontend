import { Box, Stack, TextField, Typography } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import FormControl from "@mui/material/FormControl";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Link, useFetcher } from "react-router";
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

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return;

  const currentUser = store.getState().user!;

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
  const [deleteAccountAlertDialogIsOpen, setDeleteTopicAlertDialogIsOpen] =
    React.useState(false);

  const handleOpenAlertDialog = () => {
    setDeleteTopicAlertDialogIsOpen(true);
  };

  const handleCloseAlertDialog = () => {
    setDeleteTopicAlertDialogIsOpen(false);
    setTopicNameForConfirmation("");
  };

  let fetcher = useFetcher();

  const outlinedPasswordId = React.useId();
  const [showPassword, setShowPassword] = React.useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
  };

  const [topicNameForDeleteConfirmation, setTopicNameForConfirmation] =
    React.useState("");
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="body1" gutterBottom sx={{ fontSize: 20 }}>
        Username: {user.name}
      </Typography>
      <Typography variant="body1" gutterBottom sx={{ fontSize: 20 }}>
        Email: {user.email}
      </Typography>

      <Stack spacing={2} sx={{ fontSize: 20, width: "fit-content" }}>
        <Link to="/account/change-username">Change Username</Link>
        <Link to="/account/change-password">Change Password</Link>

      <Box>
      <Button variant="contained" color="error" onClick={handleOpenAlertDialog}>
        Delete My Account
      </Button>
      <Dialog
        open={deleteAccountAlertDialogIsOpen}
        onClose={handleCloseAlertDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <fetcher.Form method="post" action="/account/delete">
          <DialogTitle id="alert-dialog-title">
            Delete account permanently?
          </DialogTitle>
          <DialogContent>
            <DialogContentText
              id="alert-dialog-description"
              // sx={{ color: "red" }}
            >
              All your posts and comments will appear as [deleted] as long as
              the topic exists. <br />
              To proceed, enter your password below:
            </DialogContentText>
            <FormControl variant="outlined" sx={{mt: 1, width: "100%"}}>
              <InputLabel htmlFor={`${outlinedPasswordId}-input`}>
                Password
              </InputLabel>
              <OutlinedInput
                id={`${outlinedPasswordId}-input`}
                type={showPassword ? "text" : "password"}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={
                        showPassword
                          ? "hide the password"
                          : "display the password"
                      }
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      onMouseUp={handleMouseUpPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
                label="Password"
                name="password"
              />
            </FormControl>
            {fetcher.data?.error && (
              <Typography variant="subtitle1" sx={{ color: "red" }}>
                {fetcher.data.error}
              </Typography>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseAlertDialog} autoFocus>
              Cancel
            </Button>
            <Button sx={{ color: "red" }} type="submit">Delete</Button>
          </DialogActions>
        </fetcher.Form>
      </Dialog></Box>

      </Stack>
    </Box>
  );
}
