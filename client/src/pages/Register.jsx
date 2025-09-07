import { useState } from 'react';
import { register } from '../api/auth';
import useAuth from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';

export default function Register(){
  const nav = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ username:'', email:'', password:'', bio:'', avatarUrl:'' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const { token, user } = await register(form);
      localStorage.setItem('token', token); setUser(user); nav('/');
    } catch (e) { setErr(e.response?.data?.message || 'Registration failed'); }
  };

  return (
    <div className="auth">
      <form className="auth-card" onSubmit={submit}>
        <h2>Create account</h2>
        {err && <div className="error">{err}</div>}
        <input placeholder="Username" value={form.username} onChange={e=>setForm({...form, username:e.target.value})}/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
        <input placeholder="Avatar URL (optional)" value={form.avatarUrl} onChange={e=>setForm({...form, avatarUrl:e.target.value})}/>
        <textarea placeholder="Bio (optional)" value={form.bio} onChange={e=>setForm({...form, bio:e.target.value})}/>
        <button className="btn">Register</button>
        <p>Have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
