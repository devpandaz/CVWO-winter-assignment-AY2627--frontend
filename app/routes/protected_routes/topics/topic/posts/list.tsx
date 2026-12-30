import CardActionArea from "@mui/material/CardActionArea";
import CreateIcon from "@mui/icons-material/Create";
import type { Route } from "./+types/list";
import { Link, useNavigate } from "react-router";
import { fetchResource } from "~/lib/utils";
import { Box, Card } from "@mui/material";
import type { Post } from "~/lib/types";
import Fab from "@mui/material/Fab";
import { topicContext } from "../context";
import { PostCardContent } from "../../../../../components/post-and-comments";

export async function clientLoader({
  params,
  context,
}: Route.ClientLoaderArgs) {
  const posts = await fetchResource<Post[]>(
    "get",
    `/topics/${params.topicName}/posts`,
  );
  return { posts: posts as Post[], topic: context.get(topicContext) };
}

// HydrateFallback is rendered while the client loader is running
export function HydrateFallback() {
  return <div>Loading...</div>;
}

export function meta({loaderData}: Route.MetaArgs) {
  if (!loaderData) return

  const { topic } = loaderData;

  return [
    { title: `Posts - ${topic.displayName}` },
    {
      name: "description",
      content: `Posts - ${topic.displayName}`,
    },
  ];
}

export default function TopicPosts({ loaderData, params }: Route.ComponentProps) {
  const { posts, topic } = loaderData;
  // console.log(posts);

  const navigate = useNavigate();

  return (
    <>
      {posts.length == 0 && <p>No posts yet. </p>}
      {posts.map((post) => (
        <Box key={post.ID} sx={{ minWidth: 275 }}>
          <Card variant="outlined">
            <CardActionArea
              // component={Link}
              // to={`/topics/${topic.name}/posts/${post.ID}`}
              onClick={() => {
                navigate(`/topics/${topic.name}/posts/${post.ID}`);
              }}
            >
              <PostCardContent
                post={post}
                topic={topic}
                detailed={false}
                inView="topic"
              />
            </CardActionArea>
          </Card>
        </Box>
      ))}

      <Fab
        component={Link}
        to={`/topics/${params.topicName}/posts/new`}
        variant="extended"
        color="primary"
        sx={{ position: "fixed", bottom: 30, right: 30 }}
      >
        <CreateIcon sx={{ mr: 1 }} />
        New Post
      </Fab>
    </>
  );
}
