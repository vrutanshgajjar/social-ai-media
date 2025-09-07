import { useState } from "react";

const CommentList = ({ comments, onAddComment }) => {
  const [commentText, setCommentText] = useState("");

  const handleAddComment = () => {
    if (commentText.trim() === "") return;
    onAddComment(commentText);
    setCommentText("");
  };

  return (
    <div className="comment-section">
      <h4>Comments</h4>
      <ul className="comments">
        {comments.length === 0 ? (
          <li>No comments yet</li>
        ) : (
          comments.map((c, index) => (
            <li key={index} className="comment">
              <strong>{c.username}: </strong>
              {c.text}
            </li>
          ))
        )}
      </ul>
      <div className="comment-input">
        <input
          type="text"
          placeholder="Write a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <button onClick={handleAddComment}>Post</button>
      </div>
    </div>
  );
};

export default CommentList;
