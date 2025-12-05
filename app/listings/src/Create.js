import React, { useState } from "react";
import { useParams } from "react-router-dom"; // only needed for comment/delete on an existing post
import { baseUrl } from "./config";

function Create() {
  const { id: postId } = useParams() || {}; // if this page is used for existing post
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [body, setBody] = useState("");

  // 1) CREATE POST (POST /posts)
  const handleCreatePost = async (e) => {
    e.preventDefault();

    await fetch(`${baseUrl}/posts`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        author,
        title,
        tags: tags.split(","),
        body,
      }),
    }).then((resp) => resp.json());

    // optionally clear form or navigate
    setAuthor("");
    setTitle("");
    setTags("");
    setBody("");
  };

  // 2) ADD COMMENT (PATCH /posts/comment/:id)
  const handleAddComment = async () => {
    if (!postId) return; // make sure we have an id

    await fetch(`${baseUrl}/posts/comment/${postId}`, {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        author,
        body,
      }),
    });
  };

  // 3) DELETE POST (DELETE /posts/:id)
  const handleDeletePost = async () => {
    if (!postId) return;

    await fetch(`${baseUrl}/posts/${postId}`, {
      method: "DELETE",
    });
  };

  return (
    <div>
      <h1>Create a New Post</h1>
      <form onSubmit={handleCreatePost}>
        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button type="submit">Create Post</button>
      </form>

      {/* Optional: comment + delete for existing post */}
      {postId && (
        <>
          <h2>Actions for Existing Post</h2>
          <button onClick={handleAddComment}>Add Comment</button>
          <button onClick={handleDeletePost}>Delete Post</button>
        </>
      )}
    </div>
  );
}

export default Create;
