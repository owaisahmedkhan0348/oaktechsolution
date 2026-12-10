import { useEffect, useState } from 'react';
import { api, mediaUrl } from '../../api';
import { usePageTitle, useSite } from '../../site';

const initialForm = {
  id: 0,
  name: '',
  categoryId: '',
  shortDescription: '',
  downloadUrl: '',
  youtubeUrl: '',
  introduction: '',
  installationGuide: '',
  isPublished: true,
  logoPath: '',
};

export default function SoftwareAdmin() {
  usePageTitle('Software Management');
  const { refresh: refreshSite } = useSite();
  const [rows, setRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [logoFile, setLogoFile] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const data = await api.adminSoftware();
      setRows(data.software || []);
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
      name: row.name || '',
      categoryId: row.categoryId ? String(row.categoryId) : '',
      shortDescription: row.shortDescription || '',
      downloadUrl: row.downloadUrl || '',
      youtubeUrl: row.youtubeUrl || '',
      introduction: row.introduction || '',
      installationGuide: row.installationGuide || '',
      isPublished: Boolean(row.isPublished),
      logoPath: row.logo || '',
    });
    setLogoFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setForm(initialForm);
    setLogoFile(null);
  }

  async function submit(event) {
    event.preventDefault();
    setFlash(null);
    setSaving(true);
    try {
      const fd = new FormData();
      if (form.id) fd.append('id', String(form.id));
      fd.append('name', form.name);
      fd.append('category_id', form.categoryId);
      fd.append('short_description', form.shortDescription);
      fd.append('download_url', form.downloadUrl);
      fd.append('youtube_url', form.youtubeUrl);
      fd.append('introduction', form.introduction);
      fd.append('installation_guide', form.installationGuide);
      fd.append('is_published', form.isPublished ? '1' : '0');
      if (logoFile) {
        fd.append('logo', logoFile);
      }

      const res = await api.saveSoftware(fd, form.id || null);
      setFlash({ type: 'success', message: res.message || 'Software saved.' });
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
    if (!window.confirm(`Delete "${row.name}"?`)) return;
    setFlash(null);
    try {
      const res = await api.deleteSoftware(row.id);
      setFlash({ type: 'success', message: res.message || 'Software deleted.' });
      if (form.id === row.id) resetForm();
      await load();
      refreshSite();
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    }
  }

  const needle = search.trim().toLowerCase();
  const visibleRows = rows.filter(
    (r) =>
      !needle ||
      r.name.toLowerCase().includes(needle) ||
      (r.categoryName || '').toLowerCase().includes(needle)
  );

  return (
    <>
      <h2 className="text-2xl font-bold text-[#18263b] mb-6">Software Management</h2>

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
          {form.id ? 'Edit Software' : 'Add Software'}
        </h5>

        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Software Name *
            </label>
            <input
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              required
              maxLength={160}
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </div>

          <div>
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

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Short Description
            </label>
            <input
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              value={form.shortDescription}
              onChange={(e) =>
                setForm((f) => ({ ...f, shortDescription: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              MEGA / Download URL
            </label>
            <input
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              placeholder="https://..."
              value={form.downloadUrl}
              onChange={(e) =>
                setForm((f) => ({ ...f, downloadUrl: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              YouTube URL
            </label>
            <input
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              placeholder="https://youtube.com/..."
              value={form.youtubeUrl}
              onChange={(e) =>
                setForm((f) => ({ ...f, youtubeUrl: e.target.value }))
              }
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Introduction (Roman Urdu)
            </label>
            <textarea
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              rows={4}
              value={form.introduction}
              onChange={(e) =>
                setForm((f) => ({ ...f, introduction: e.target.value }))
              }
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Installation Guide (Roman Urdu)
            </label>
            <textarea
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              rows={4}
              value={form.installationGuide}
              onChange={(e) =>
                setForm((f) => ({ ...f, installationGuide: e.target.value }))
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Logo (PNG, JPG, WEBP, SVG — max 2 MB)
            </label>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.svg"
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-1.5 text-sm text-[#18263b]"
              onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
            />
            {form.logoPath && !logoFile ? (
              <div className="mt-2 flex items-center gap-2 text-xs text-[#66758a]">
                <img
                  src={mediaUrl(form.logoPath)}
                  alt="Current logo"
                  className="h-8 w-8 object-contain rounded border border-[#d6deea] bg-white p-0.5"
                />
                <span>Current logo stored</span>
              </div>
            ) : null}
          </div>

          <div className="flex items-end pb-2">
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

          <div className="md:col-span-2 flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              disabled={saving}
              className="btn-oak-primary px-4 py-2 rounded-lg text-sm cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save Software'}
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h5 className="text-base font-bold text-[#18263b] m-0">
            All Software ({visibleRows.length})
          </h5>
          <input
            type="search"
            placeholder="Filter by name or category..."
            className="rounded-lg border border-[#d6deea] px-3 py-1.5 text-sm text-[#18263b] sm:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="text-sm text-[#66758a]">Loading software…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-[#66758a]">
                  <th className="py-2.5 pr-4 font-semibold">Name</th>
                  <th className="py-2.5 pr-4 font-semibold">Category</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-3 pr-4 font-medium text-[#18263b]">
                      <div className="flex items-center gap-2.5">
                        {row.logo ? (
                          <img
                            src={mediaUrl(row.logo)}
                            alt=""
                            className="h-7 w-7 object-contain rounded bg-slate-100 p-0.5 shrink-0"
                          />
                        ) : null}
                        <span>{row.name}</span>
                      </div>
                    </td>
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
