import { useEffect, useState } from 'react';
import { follow, unfollow, getProfile } from '../api/users';
import useAuth from '../hooks/useAuth';

export default function FollowButton({ username }) {
  const { user } = useAuth();
  const [isFollowing, setFollowing] = useState(false);

  useEffect(()=> {
    (async()=>{
      const p = await getProfile(username);
      setFollowing(p.user.followers?.includes(user?.id));
    })();
  }, [username, user?.id]);

  const toggle = async () => {
    if (isFollowing) await unfollow(username); else await follow(username);
    setFollowing(!isFollowing);
  };

  if (user?.username === username) return null;
  return <button className="btn" onClick={toggle}>{isFollowing ? 'Unfollow' : 'Follow'}</button>;
}
