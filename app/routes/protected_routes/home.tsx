import { Box, Typography } from "@mui/material";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Gossip with Go" },
    {
      name: "description",
      content: "CVWO Winter Assignment 2027: Web Forum",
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
      <Typography sx={{textAlign: "center"}}>CVWO Winter Assignment 2027: Web Forum - Gossip with Go (GwG)</Typography>
    </Box>
  );
}
