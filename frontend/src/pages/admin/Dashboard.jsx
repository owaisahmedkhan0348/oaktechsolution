import { useEffect, useState } from 'react';
import { api } from '../../api';
import { usePageTitle } from '../../site';

export default function Dashboard() {
  usePageTitle('Dashboard');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .stats()
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <h2 className="text-2xl font-bold text-[#18263b] mb-6">Dashboard</h2>

      {error ? (
        <div className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(data?.counts || []).map((item) => (
          <div
            className="bg-white rounded-xl p-6 shadow-[0_8px_30px_rgba(29,53,87,0.06)]"
            key={item.label}
          >
            <div className="text-sm text-[#66758a] mb-1">{item.label}</div>
            <div className="text-4xl font-extrabold text-[#18263b]">{item.count}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 mt-6 shadow-[0_8px_30px_rgba(29,53,87,0.06)]">
        <h5 className="text-lg font-bold text-[#18263b] mb-1">
          Welcome, {data?.username || 'Admin'}.
        </h5>
        <p className="text-[#66758a] mb-0">
          Use the navigation to manage software, services, enquiries and website contact settings.
        </p>
      </div>
    </>
  );
}
