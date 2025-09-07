import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function NavBar(){
  const { user, logout } = useAuth();
  return (
    <nav className="nav">
      <Link className="brand" to="/">SocialAI</Link>
      {user && (
        <div className="nav-actions">
          <Link to="/">Feed</Link>
          <Link to="/generate">Generate</Link>
          <Link to="/messages">Messages</Link>
          <Link to={`/u/${user.username}`}>Profile</Link>
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      )}
      {!user && (
        <div className="nav-actions">
          <Link to="/login">Login</Link>
          <Link to="/register" className="btn">Sign up</Link>
        </div>
      )}
    </nav>
  );
}
