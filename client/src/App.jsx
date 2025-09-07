import { useEffect } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import useAuth from './hooks/useAuth';
import NavBar from './components/NavBar';
import Login from './pages/Login';
import Register from './pages/Register';
import Feed from './pages/Feed';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import GenerateImage from './pages/GenerateImage';

export default function App() {
  const { user, ready } = useAuth();
  useEffect(()=>{ document.title='Social AI Media'; },[]);
  if (!ready) return null;

  return (
    <div className="app">
      <NavBar />
      <div className="container">
        <Routes>
          <Route path="/" element={user ? <Feed/> : <Navigate to="/login" />} />
          <Route path="/login" element={!user ? <Login/> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register/> : <Navigate to="/" />} />
          <Route path="/u/:username" element={user ? <Profile/> : <Navigate to="/login" />} />
          <Route path="/messages" element={user ? <Messages/> : <Navigate to="/login" />} />
          <Route path="/generate" element={user ? <GenerateImage/> : <Navigate to="/login" />} />
          <Route path="*" element={<div style={{padding:24}}>Not found. <Link to="/">Home</Link></div>} />
        </Routes>
      </div>
    </div>
  );
}
