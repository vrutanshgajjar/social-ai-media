import { useState } from 'react';
import { textToImage } from '../api/generate';
import { createPost } from '../api/posts';

export default function GenerateImage(){
  const [prompt, setPrompt] = useState('');
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const { imageBase64 } = await textToImage(prompt.trim());
      setImg(imageBase64);
    } finally { setLoading(false); }
  };

  const download = () => {
    if (!img) return;
    const a = document.createElement('a');
    a.href = img;
    a.download = `gen-${Date.now()}.png`;
    a.click();
  };

  const shareAsPost = async () => {
    if (!img) return;
    // In a production app you'd upload to storage; here we embed as data URL for simplicity
    const post = await createPost({ text: prompt, imageUrl: img });
    alert('Posted!');
  };

  return (
    <div className="generate">
      <form className="composer" onSubmit={generate}>
        <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Describe an image to generate..." />
        <div className="composer-actions">
          <button className="btn" disabled={loading}>{loading?'Generating...':'Generate'}</button>
        </div>
      </form>

      {img && (
        <div className="generated">
          <img src={img} alt="generated" style={{maxWidth:'100%', borderRadius:12}} />
          <div className="actions">
            <button className="btn" onClick={download}>Download</button>
            <button className="btn" onClick={shareAsPost}>Share as Post</button>
          </div>
        </div>
      )}
    </div>
  );
}
