import { useState } from "react";
import { postData } from "../raw-data/post-data.js";

function Posts() {
  const [data, setData] = useState(postData);
  function handleLike(postId) {
    const newData = data.map((post) => {
      if (post.id === postId) {
        return { ...post, likes: post.likes + 1 };
      }
      return post;
    });
    setData(newData);
  }
  function handleUnlike(postId) {
    const newData = data.map((post) => {
      if (post.id === postId) {
        if (post.likes <= 0) return post;
        else return { ...post, likes: post.likes - 1 };
      }
      return post;
    });
    setData(newData);
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      {data.map((post) => (
        <div className="post-list" key={post.id}>
          <div className="post-item">
            <div className="post-header">
              <h2>Post Title #{post.id}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                <span className="post-likes">{post.likes}</span>
              </div>
            </div>
            <p className="post-content">{post.content}</p>
            <div className="post-actions">
              <button
                className="like-button"
                onClick={() => handleLike(post.id)}
              >
                Like
              </button>
              <button
                className="dislike-button"
                onClick={() => handleUnlike(post.id)}
              >
                Dislike
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Posts;
