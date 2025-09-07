import { useState } from 'react';
import { createPost } from '../api/posts';

export default function PostComposer({ onPostCreated }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      const post = await createPost({ text });
      onPostCreated?.(post);
      setText('');
    } finally { setLoading(false); }
  };
  return (
    <form className="composer" onSubmit={handleSubmit}>
      <textarea
        maxLength={280}
        value={text}
        onChange={e=>setText(e.target.value)}
        placeholder="What's happening?"
      />
      <div className="composer-actions">
        <span>{text.length}/280</span>
        <button className="btn" disabled={loading || !text.trim()}>{loading?'Posting...':'Post'}</button>
      </div>
    </form>
  );
}
