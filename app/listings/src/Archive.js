import React, { useEffect, useState } from "react";
import { baseUrl } from "./config";

function Archive() {
  const [posts, setPosts] = useState([]);

  const loadArchive = async () => {
    const results = await fetch(`${baseUrl}/posts/`).then((resp) =>
      resp.json()
    );
    setPosts(results);
  };

  useEffect(() => {
    loadArchive();
  }, []);

  return (
    <div>
      <h1>All Posts</h1>
      {posts.map((post) => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>by {post.author}</p>
        </div>
      ))}
    </div>
  );
}

export default Archive;
