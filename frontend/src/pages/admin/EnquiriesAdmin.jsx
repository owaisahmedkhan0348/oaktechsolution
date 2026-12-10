import { useEffect, useState } from 'react';
import { api } from '../../api';
import { usePageTitle } from '../../site';

export default function EnquiriesAdmin() {
  usePageTitle('Website Enquiries');
  const [rows, setRows] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [flash, setFlash] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const data = await api.enquiries();
      const list = data.enquiries || [];
      setRows(list);
      const map = {};
      for (const item of list) map[item.id] = item.status || 'pending';
      setStatuses(map);
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function saveStatus(id) {
    setFlash(null);
    try {
      const res = await api.updateEnquiryStatus(id, statuses[id] || 'pending');
      setFlash({ type: 'success', message: res.message || 'Enquiry updated.' });
      await load();
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete enquiry?')) return;
    setFlash(null);
    try {
      const res = await api.deleteEnquiry(id);
      setFlash({ type: 'success', message: res.message || 'Enquiry deleted.' });
      await load();
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    }
  }

  return (
    <>
      <h2 className="text-2xl font-bold text-[#18263b] mb-6">Website Enquiries</h2>

      {flash ? (
        <div
          className={`mb-4 rounded-lg px-4 py-3 text-sm border ${
            flash.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {flash.message}
        </div>
      ) : null}

      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-[0_8px_30px_rgba(29,53,87,0.06)]">
        {loading ? (
          <p className="text-sm text-[#66758a]">Loading enquiries…</p>
        ) : rows.length === 0 ? (
          <p className="text-sm text-[#66758a] mb-0">No enquiries submitted yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-[#66758a]">
                  <th className="py-2.5 pr-4 font-semibold">Date</th>
                  <th className="py-2.5 pr-4 font-semibold">Customer</th>
                  <th className="py-2.5 pr-4 font-semibold">Contact</th>
                  <th className="py-2.5 pr-4 font-semibold">Service / Message</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 last:border-0 align-top">
                    <td className="py-3 pr-4 text-[#66758a] whitespace-nowrap">
                      {row.createdAt
                        ? new Date(row.createdAt).toLocaleString()
                        : '—'}
                    </td>
                    <td className="py-3 pr-4 font-medium text-[#18263b]">{row.name}</td>
                    <td className="py-3 pr-4 text-[#66758a]">
                      <div>{row.email}</div>
                      {row.phone ? <div>{row.phone}</div> : null}
                    </td>
                    <td className="py-3 pr-4 text-[#18263b] max-w-md">
                      {row.serviceRequired ? (
                        <strong className="block mb-1">{row.serviceRequired}</strong>
                      ) : null}
                      <span className="text-[#66758a] whitespace-pre-wrap">{row.message}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                          row.status === 'completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-1.5 mb-2">
                        <select
                          className="rounded border border-[#d6deea] bg-white px-2 py-1 text-xs text-[#18263b]"
                          value={statuses[row.id] || 'pending'}
                          onChange={(e) =>
                            setStatuses((s) => ({ ...s, [row.id]: e.target.value }))
                          }
                        >
                          <option value="pending">Pending</option>
                          <option value="completed">Completed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => saveStatus(row.id)}
                          className="btn-oak-primary px-2.5 py-1 rounded text-xs cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(row.id)}
                        className="px-2.5 py-1 rounded border border-red-500 text-red-600 hover:bg-red-500 hover:text-white text-xs font-medium cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
