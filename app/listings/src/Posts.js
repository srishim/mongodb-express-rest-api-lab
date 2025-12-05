// app/listings/src/Post.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // make sure react-router-dom is installed/used
import { baseUrl } from "./config";

function Post() {
  const { id } = useParams();       // this is params.id
  const [post, setPost] = useState(null);

  const loadPost = async () => {
    const result = await fetch(`${baseUrl}/posts/${id}`).then((resp) =>
      resp.json()
    );
    setPost(result);
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  if (!post) {
    return <div>Loading post...</div>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p><strong>Author:</strong> {post.author}</p>
      <p>{post.body}</p>

      {post.tags && (
        <p>
          <strong>Tags:</strong> {post.tags.join(", ")}
        </p>
      )}

      {post.comments && post.comments.length > 0 && (
        <div>
          <h3>Comments</h3>
          <ul>
            {post.comments.map((c, idx) => (
              <li key={idx}>
                <strong>{c.author}:</strong> {c.body}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Post;
