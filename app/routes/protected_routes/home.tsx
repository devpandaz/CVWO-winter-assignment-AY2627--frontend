import type { Route } from "./+types/home";
import { Welcome } from "../../components/welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  // const res = await fetch(`/api/products/${params.pid}`);
  // const product = await res.json();
  // return product;

  // const { data, error } = await authClient.signIn.email({
  //   email: "superjackxh@gmail.com", // required, The email address of the user.
  //   password: "password1234", // required, The password of the user. It should be at least 8 characters long and max 128 by default.
  //   rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
  //   callbackURL: "https://example.com/callback", // An optional URL to redirect to after the user signs in. (optional)
  // });
  // console.log(data, error);
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Home() {
  return <Welcome />;
}
