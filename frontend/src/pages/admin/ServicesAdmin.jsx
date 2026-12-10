import { useEffect, useState } from 'react';
import { api } from '../../api';
import { usePageTitle, useSite } from '../../site';

const initialForm = {
  id: 0,
  title: '',
  categoryId: '',
  description: '',
  isPublished: true,
};

export default function ServicesAdmin() {
  usePageTitle('IT Services');
  const { refresh: refreshSite } = useSite();
  const [rows, setRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const data = await api.adminServices();
      setRows(data.services || []);
      setCategories(data.categories || []);
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(row) {
    setForm({
      id: row.id,
      title: row.title || '',
      categoryId: row.categoryId ? String(row.categoryId) : '',
      description: row.description || '',
      isPublished: Boolean(row.isPublished),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setForm(initialForm);
  }

  async function submit(event) {
    event.preventDefault();
    setFlash(null);
    setSaving(true);
    try {
      const res = await api.saveService(
        {
          title: form.title,
          category_id: form.categoryId,
          description: form.description,
          is_published: form.isPublished,
        },
        form.id || null
      );
      setFlash({ type: 'success', message: res.message || 'Service saved.' });
      resetForm();
      await load();
      refreshSite();
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function remove(row) {
    if (!window.confirm(`Delete "${row.title}"?`)) return;
    setFlash(null);
    try {
      const res = await api.deleteService(row.id);
      setFlash({ type: 'success', message: res.message || 'Service deleted.' });
      if (form.id === row.id) resetForm();
      await load();
      refreshSite();
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    }
  }

  return (
    <>
      <h2 className="text-2xl font-bold text-[#18263b] mb-6">IT Services</h2>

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

      <div className="bg-white rounded-xl p-6 mb-6 shadow-[0_8px_30px_rgba(29,53,87,0.06)]">
        <h5 className="text-lg font-bold text-[#18263b] mb-4">
          {form.id ? 'Edit Service' : 'Add Service'}
        </h5>

        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6">
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Service Title *
            </label>
            <input
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              required
              maxLength={190}
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
          </div>

          <div className="md:col-span-6">
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Category
            </label>
            <select
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              value={form.categoryId}
              onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-12">
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Description
            </label>
            <textarea
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              rows={2}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
            />
          </div>

          <div className="md:col-span-12">
            <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-[#18263b]">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[#d6deea]"
                checked={form.isPublished}
                onChange={(e) =>
                  setForm((f) => ({ ...f, isPublished: e.target.checked }))
                }
              />
              Published
            </label>
          </div>

          <div className="md:col-span-12 flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={saving}
              className="btn-oak-primary px-4 py-2 rounded-lg text-sm cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save Service'}
            </button>
            {form.id ? (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-lg text-sm border border-[#d6deea] text-[#18263b] hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl p-4 sm:p-6 shadow-[0_8px_30px_rgba(29,53,87,0.06)]">
        {loading ? (
          <p className="text-sm text-[#66758a]">Loading services…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-[#66758a]">
                  <th className="py-2.5 pr-4 font-semibold">Service</th>
                  <th className="py-2.5 pr-4 font-semibold">Category</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-3 pr-4 font-medium text-[#18263b]">{row.title}</td>
                    <td className="py-3 pr-4 text-[#66758a]">
                      {row.categoryName || '—'}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                          row.isPublished
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {row.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => startEdit(row)}
                        className="px-2.5 py-1 rounded border border-[#1976ee] text-[#1976ee] hover:bg-[#1976ee] hover:text-white text-xs font-medium mr-2 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(row)}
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
