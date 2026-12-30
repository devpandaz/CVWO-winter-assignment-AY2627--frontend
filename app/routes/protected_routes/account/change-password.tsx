import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
} from "@mui/material";
import { Form } from "react-router";
import * as React from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import type { Route } from "./+types/change-password";
import axios from "axios";
import { fetchResource } from "~/lib/utils";

export async function clientAction({ request }: Route.ClientActionArgs) {
  let formData = await request.formData();
  let oldPassword = formData.get("oldPassword");
  let newPassword = formData.get("newPassword");
  let newPasswordAgain = formData.get("newPasswordAgain");

  try {
    await fetchResource("post", `/auth/change-password`, {
      oldPassword,
      newPassword,
      newPasswordAgain,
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

export function meta({loaderData}: Route.MetaArgs) {
  return [
    { title: `Change password` },
    {
      name: "description",
      content: `Change password`,
    },
  ];
}

export default function ChangePassword({ actionData }: Route.ComponentProps) {
  const oldPasswordId = React.useId();
  const [showOldPassword, setShowOldPassword] = React.useState(false);
  const handleClickShowOldPassword = () => setShowOldPassword((show) => !show);

  const newPasswordId = React.useId();
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const handleClickShowNewPassword = () => setShowNewPassword((show) => !show);

  const newPasswordAgainId = React.useId();
  const [showNewPasswordAgain, setShowNewPasswordAgain] = React.useState(false);
  const handleClickShowNewPasswordAgain = () =>
    setShowNewPasswordAgain((show) => !show);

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
  return (
    <>
      <h1>Change Password</h1>
      <Form method="post">
        <Stack spacing={2}>
          <FormControl sx={{ m: 1 }} variant="outlined">
            <InputLabel htmlFor={`${oldPasswordId}-input`}>
              Old Password
            </InputLabel>
            <OutlinedInput
              id={`${oldPasswordId}-input`}
              type={showOldPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showOldPassword
                        ? "hide the password"
                        : "display the password"
                    }
                    onClick={handleClickShowOldPassword}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                    edge="end"
                  >
                    {showOldPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="Old Password"
              name="oldPassword"
            />
          </FormControl>
          <FormControl sx={{ m: 1 }} variant="outlined">
            <InputLabel htmlFor={`${newPasswordId}-input`}>
              New Password
            </InputLabel>
            <OutlinedInput
              id={`${newPasswordId}-input`}
              type={showNewPassword ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showNewPassword
                        ? "hide the password"
                        : "display the password"
                    }
                    onClick={handleClickShowNewPassword}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                    edge="end"
                  >
                    {showNewPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="New Password"
              name="newPassword"
            />
          </FormControl>
          <FormControl sx={{ m: 1 }} variant="outlined">
            <InputLabel htmlFor={`${newPasswordAgainId}-input`}>
              New Password Again
            </InputLabel>
            <OutlinedInput
              id={`${newPasswordAgainId}-input`}
              type={showNewPasswordAgain ? "text" : "password"}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showNewPasswordAgain
                        ? "hide the password"
                        : "display the password"
                    }
                    onClick={handleClickShowNewPasswordAgain}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                    edge="end"
                  >
                    {showNewPasswordAgain ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              label="New Password Again"
              name="newPasswordAgain"
            />
          </FormControl>
          <Button variant="contained" type="submit">
            Change Password
          </Button>

          {actionData?.error && (
            <Typography variant="subtitle1" sx={{ color: "red" }}>
              {actionData.error}
            </Typography>
          )}
          {actionData?.success && (
            <Typography variant="subtitle1" sx={{ color: "green" }}>
              Your password has been changed.
            </Typography>
          )}
        </Stack>
      </Form>
    </>
  );
}
