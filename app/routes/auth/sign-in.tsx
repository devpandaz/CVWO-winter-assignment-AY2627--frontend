import * as React from "react";
import { Form, redirect } from "react-router";
import type { Route } from "./+types/sign-in";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL } from "~/lib/constants";
import { signIn, updateAccessToken } from "~/features/user/userSlice";

import { useAppDispatch } from "~/hooks";
import { useNavigate } from "react-router";
import { store } from "~/store";

export async function clientAction({ request }: Route.ClientActionArgs) {
  let formData = await request.formData();
  let username = formData.get("username");
  let password = formData.get("password");

  try {
    const response: AxiosResponse<{
      status: string;
      username: string;
      accessToken: string;
    }> = await axios.post(
      `${API_BASE_URL}/auth/sign-in`,
      {
        username,
        password,
      },
      { withCredentials: true },
    );

    store.dispatch(
      signIn({
        username: response.data.username,
        accessToken: response.data.accessToken,
      }),
    );

    return redirect("/topics");
  } catch (error) {
    if (axios.isAxiosError<{ status: string; error: string }>(error)) {
      return { error: error.response?.data.error };
    } else {
      throw error;
    }
  }
}

export default function SignIn({ actionData }: Route.ComponentProps) {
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
      <h1>Sign In</h1>
      <Form method="post">
        <TextField
          id="outlined-basic"
          label="Username"
          variant="outlined"
          name="username"
        />
        <FormControl sx={{ m: 1, width: "25ch" }} variant="outlined">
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
                    showPassword ? "hide the password" : "display the password"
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
        {actionData && <p>{actionData.error}</p>}
      </Form>
    </div>
  );
}
