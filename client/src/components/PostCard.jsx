import { useState } from 'react';
import { likePost, unlikePost, addComment } from '../api/posts';
import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState('');

  const toggleLike = async () => {
    const liked = post.likes?.includes('me'); // simplified; ideally track by user context
    if (liked) {
      const r = await unlikePost(post._id);
      setLikes(r.likes);
    } else {
      const r = await likePost(post._id);
      setLikes(r.likes);
    }
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const c = await addComment(post._id, commentText.trim());
    setComments(prev => [...prev, c]);
    setCommentText('');
  };

  return (
    <div className="post">
      <div className="post-head">
        <img className="avatar" src={post.author.avatarUrl || 'https://placehold.co/48'} alt="a"/>
        <div>
          <Link className="username" to={`/u/${post.author.username}`}>@{post.author.username}</Link>
          <div className="timestamp">{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>
      {post.text && <p className="post-text">{post.text}</p>}
      {post.imageUrl && <img className="post-image" src={post.imageUrl} alt="generated" />}
      <div className="post-actions">
        <button onClick={toggleLike}>❤️ {likes}</button>
      </div>
      <div className="comments">
        {comments.map((c, i) => (
          <div key={i} className="comment">
            <span className="comment-user">@{c.author?.username || 'user'}:</span> {c.text}
          </div>
        ))}
        <form onSubmit={submitComment} className="comment-form">
          <input value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Write a comment..." />
          <button className="btn">Reply</button>
        </form>
      </div>
    </div>
  );
}
