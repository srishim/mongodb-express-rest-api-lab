// app/listings/src/Home.js
import React, { useEffect, useState } from "react";
import { baseUrl } from "./config";

function Home() {
  const [posts, setPosts] = useState([]);

  const loadPosts = async () => {
    const results = await fetch(`${baseUrl}/posts/latest`).then((resp) =>
      resp.json()
    );
    setPosts(results);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div>
      <h1>Latest Posts</h1>
      {posts.map((post) => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>by {post.author}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
