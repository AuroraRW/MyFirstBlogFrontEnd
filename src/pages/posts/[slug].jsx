import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { getPost } from "@/api/postsApi";

export default function PostPage() {
  const router = useRouter();
  const { slug } = router.query;

  const [post, setPost] = useState(null);

  useEffect(() => {
    if (!slug) return;

    getPost(slug).then((data) => {
      setPost(data);
    });
  }, [slug]);

  if (!post) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h1>{post.title}</h1>
      <p>{post.slug}</p>
    </div>
  );
}