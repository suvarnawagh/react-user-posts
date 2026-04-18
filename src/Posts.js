import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function Posts() {
  const { userId } = useParams();
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`).then(res => res.json()),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`).then(res => res.json())
    ]).then(([userData, postsData]) => {
      setUser(userData);
      setPosts(postsData);
      setLoading(false);
    });
  }, [userId]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/">← Back to Users</Link>
      <h1>{user?.name}'s Posts</h1>
      {posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;