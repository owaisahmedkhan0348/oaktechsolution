import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { api } from '../api';

const links = [
  ['/admin', 'Dashboard', true],
  ['/admin/software', 'Software', false],
  ['/admin/services', 'Services', false],
  ['/admin/enquiries', 'Enquiries', false],
  ['/admin/settings', 'Website Settings', false],
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add('admin-body');
    return () => document.body.classList.remove('admin-body');
  }, []);

  async function logout() {
    await api.logout().catch(() => {});
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f3f6fb] text-[#18263b]">
      <aside className="w-full md:w-64 shrink-0 bg-[#0b1b30] text-white p-4 md:min-h-screen">
        <div className="flex items-center justify-between md:mb-6">
          <h5 className="text-lg font-bold text-white m-0">OakTech Admin</h5>
          <button
            type="button"
            className="md:hidden px-2.5 py-1.5 rounded-lg border border-white/20 text-sm text-[#c5d3e4]"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <nav className={`${mobileOpen ? 'flex' : 'hidden'} md:flex flex-col gap-1 mt-4 md:mt-0`}>
          {links.map(([to, label, end]) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#173858] text-white'
                    : 'text-[#c5d3e4] hover:bg-[#173858] hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          <div className="mt-5 mb-1 px-3.5 text-[#7f93ab] text-xs font-semibold tracking-wider uppercase">
            Site
          </div>
          <NavLink
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#c5d3e4] hover:bg-[#173858] hover:text-white transition-colors"
          >
            View website
          </NavLink>
          <button
            type="button"
            onClick={logout}
            className="w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#c5d3e4] hover:bg-[#173858] hover:text-white transition-colors cursor-pointer"
          >
            Logout
          </button>
        </nav>
      </aside>

      <section className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
        <Outlet />
      </section>
    </div>
  );
}
