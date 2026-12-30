import { Box, Typography } from "@mui/material";
import type { Route } from "./+types/home";
import { redirect } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CVWO Winter Assignment 2027" },
    {
      name: "description",
      content: "CVWO Winter Assignment 2027",
    },
  ];
}
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  // return redirect("/topics")
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export default function Home() {
  return (
    <Box sx={{mt: 2}}>
      <Typography sx={{textAlign: "center"}}>CVWO Winter Assignment 2027</Typography>
    </Box>
  );
}
