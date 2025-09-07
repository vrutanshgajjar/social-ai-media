import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProfile } from '../api/users';
import FollowButton from '../components/FollowButton';
import PostCard from '../components/PostCard';

export default function Profile(){
  const { username } = useParams();
  const [data, setData] = useState(null);
  useEffect(()=>{ (async()=> setData(await getProfile(username)))(); }, [username]);
  if (!data) return null;
  return (
    <div className="profile-page">
      <div className="profile-header">
        <img className="avatar-lg" src={data.user.avatarUrl || 'https://placehold.co/96'} />
        <div>
          <h2>@{data.user.username}</h2>
          <p>{data.user.bio}</p>
          <FollowButton username={data.user.username}/>
        </div>
      </div>
      <div className="profile-posts">
        {data.posts.map(p => <PostCard key={p._id} post={p} />)}
      </div>
    </div>
  );
}
