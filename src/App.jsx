import { useEffect, useState } from "react";

export default function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Список постов</h1>
      {posts.map(post => (
        <div key={post.id} style={{ marginBottom: "20px" }}>
          <strong style={{ display: "block", fontSize: "1.2em" }}>
            {post.title}
          </strong>
          <p>{post.body}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}