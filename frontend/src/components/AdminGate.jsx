import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { api, getStoredToken } from '../api';

export default function AdminGate() {
  const [state, setState] = useState('loading');

  useEffect(() => {
    document.body.classList.add('admin-body');
    if (!getStoredToken()) {
      setState('out');
      return () => document.body.classList.remove('admin-body');
    }
    api
      .me()
      .then(() => setState('in'))
      .catch(() => setState('out'));
    return () => document.body.classList.remove('admin-body');
  }, []);

  if (state === 'loading') {
    return <p className="p-8 text-[#18263b]">Loading admin…</p>;
  }
  if (state === 'out') {
    return <Navigate to="/admin/login" replace />;
  }
  return <Outlet />;
}
