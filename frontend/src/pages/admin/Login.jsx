import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api, getStoredToken } from '../../api';
import { usePageTitle } from '../../site';

export default function AdminLogin() {
  usePageTitle('Admin Login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.classList.add('admin-body');
    if (getStoredToken()) {
      api
        .me()
        .then(() => setReady(true))
        .catch(() => setReady(false));
    }
    return () => document.body.classList.remove('admin-body');
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      await api.login({ username, password });
      setReady(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  if (ready) return <Navigate to="/admin" replace />;

  return (
    <div className="min-h-screen bg-[#f3f6fb] text-[#17243a] py-12 px-4">
      <div className="max-w-md mx-auto mt-8">
        <div className="bg-white rounded-xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(29,53,87,0.08)]">
          <h3 className="text-2xl font-bold text-[#17243a] mb-1">OakTech Admin</h3>
          <p className="text-[#66758a] mb-5">Sign in to manage your website.</p>

          {error ? (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 text-sm">
              {error}
            </div>
          ) : null}

          <form onSubmit={submit}>
            <label className="block text-sm font-medium text-[#18263b] mb-1.5" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3.5 py-2.5 text-[#18263b] mb-4 focus:outline-none focus:border-[#2585ff]"
              required
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />

            <label className="block text-sm font-medium text-[#18263b] mb-1.5" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3.5 py-2.5 text-[#18263b] mb-5 focus:outline-none focus:border-[#2585ff]"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />

            <button
              className="btn-oak-primary w-full py-2.5 rounded-lg text-sm cursor-pointer disabled:opacity-60"
              disabled={sending}
            >
              {sending ? 'Signing in…' : 'Login'}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs text-[#66758a]">
            <span>Protected by JWT authentication</span>
            <Link to="/" className="text-[#1976ee] hover:underline">
              ← Back to website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
