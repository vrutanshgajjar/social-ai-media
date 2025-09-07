import { useEffect, useRef, useState } from 'react';
import { getFeed } from '../api/posts';
import PostComposer from '../components/PostComposer';
import PostCard from '../components/PostCard';

export default function Feed() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const sentinel = useRef(null);
  const loadingRef = useRef(false);

  useEffect(() => { load(page); }, []);

  const load = async (p) => {
    if (loadingRef.current || !hasMore) return;
    loadingRef.current = true;
    const data = await getFeed(p, 10);
    setItems(prev => [...prev, ...data.items]);
    setHasMore(data.hasMore);
    setPage(p + 1);
    loadingRef.current = false;
  };

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) load(page);
    }, { rootMargin: '200px' });
    if (sentinel.current) obs.observe(sentinel.current);
    return () => obs.disconnect();
  }, [page, hasMore]);

  return (
    <div className="feed">
      <PostComposer onPostCreated={(p)=>setItems(prev=>[p,...prev])}/>
      {items.map(p => <PostCard key={p._id} post={p} />)}
      <div ref={sentinel} style={{ height: 1 }} />
      {!hasMore && <div className="end">You’re all caught up ✨</div>}
    </div>
  );
}
