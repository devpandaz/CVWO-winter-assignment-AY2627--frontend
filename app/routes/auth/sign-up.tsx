import * as React from "react";
import { Form, redirect } from "react-router";
import Typography from "@mui/material/Typography";
import type { Route } from "./+types/sign-up";
import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import axios from "axios";
import { API_BASE_URL } from "~/lib/constants";

export async function clientAction({ request }: Route.ClientActionArgs) {
  let formData = await request.formData();
  let email = formData.get("email");
  let username = formData.get("username");
  let password = formData.get("password");

  try {
    await axios.post(`${API_BASE_URL}/auth/sign-up`, {
      email,
      username,
      password,
    });

    return redirect("/auth/sign-in");
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    { title: `Sign Up` },
    {
      name: "description",
      content: `Sign Up`,
    },
  ];
}

export default function SignUp({ actionData }: Route.ComponentProps) {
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

  return (
    <div>
      <h1>Sign Up</h1>
      <Form method="post">
        <Stack spacing={2}>
          <TextField
            id="outlined-basic"
            label="Email"
            variant="outlined"
            name="email"
            type="email"
          />
          <TextField
            id="outlined-basic"
            label="Username"
            variant="outlined"
            name="username"
          />
          <FormControl variant="outlined">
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
          <Button variant="contained" type="submit">
            Submit
          </Button>
          {actionData?.error && (
            <Typography variant="subtitle1" sx={{ color: "red" }}>
              {actionData.error}
            </Typography>
          )}
        </Stack>
      </Form>
    </div>
  );
}
