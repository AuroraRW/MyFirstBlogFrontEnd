import { useState } from "react";
import { useRouter } from "next/router";
import { createPost } from "@/api/postsApi";

export default function NewPost() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    try {
      const response = await createPost({
        title,
        description,
      });

      // success → backend returns { post: { title, description } }
      router.push(`/posts/${response.post.description}`);
    } catch (error) {
      // 🔥 DEBUGGING: show full error in console
      console.log("FULL ERROR:", error);
      console.log("RESPONSE DATA:", error.response?.data);

      // show backend errors OR fallback message
      setErrors(
        error.response?.data?.errors ||
        [error.message || "Something went wrong"]
      );
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h1>Create Post</h1>

      {errors.length > 0 && (
        <div style={{ color: "red", marginBottom: "20px" }}>
          {errors.map((error, index) => (
            <p key={index}>{error}</p>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label>Title</label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              border: "1px solid black",
              padding: "8px",
              borderRadius: "4px",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Description</label>
          <br />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
              width: "100%",
              border: "1px solid black",
              padding: "8px",
              borderRadius: "4px",
            }}
          />
        </div>

        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Create Post
        </button>
      </form>
    </div>
  );
}