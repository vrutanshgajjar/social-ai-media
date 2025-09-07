import { useState } from 'react';
import { login } from '../api/auth';
import useAuth from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';

export default function Login(){
  const nav = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ emailOrUsername:'', password:'' });
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const { token, user } = await login(form);
      localStorage.setItem('token', token); setUser(user); nav('/');
    } catch (e) { setErr(e.response?.data?.message || 'Login failed'); }
  };

  return (
    <div className="auth">
      <form className="auth-card" onSubmit={submit}>
        <h2>Login</h2>
        {err && <div className="error">{err}</div>}
        <input placeholder="Email or username" value={form.emailOrUsername} onChange={e=>setForm({...form, emailOrUsername:e.target.value})}/>
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
        <button className="btn">Login</button>
        <p>New here? <Link to="/register">Create account</Link></p>
      </form>
    </div>
  );
}
