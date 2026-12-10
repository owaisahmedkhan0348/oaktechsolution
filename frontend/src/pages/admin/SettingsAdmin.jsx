import { useEffect, useState } from 'react';
import { api } from '../../api';
import { usePageTitle, useSite } from '../../site';

export default function SettingsAdmin() {
  usePageTitle('Website Settings');
  const { refresh: refreshSite } = useSite();
  const [settings, setSettings] = useState({});
  const [labels, setLabels] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [pwFlash, setPwFlash] = useState(null);

  useEffect(() => {
    api
      .settings()
      .then((data) => {
        setSettings(data.settings || {});
        setLabels(data.labels || {});
      })
      .catch((err) => setFlash({ type: 'error', message: err.message }))
      .finally(() => setLoading(false));
  }, []);

  async function submitSettings(event) {
    event.preventDefault();
    setFlash(null);
    setSaving(true);
    try {
      const res = await api.saveSettings(settings);
      setSettings(res.settings || settings);
      setFlash({ type: 'success', message: res.message || 'Website settings saved.' });
      refreshSite();
    } catch (err) {
      setFlash({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function submitPassword(event) {
    event.preventDefault();
    setPwFlash(null);
    setPwSaving(true);
    try {
      const res = await api.changePassword({ currentPassword, newPassword });
      setPwFlash({ type: 'success', message: res.message || 'Password updated.' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPwFlash({ type: 'error', message: err.message });
    } finally {
      setPwSaving(false);
    }
  }

  return (
    <>
      <h2 className="text-2xl font-bold text-[#18263b] mb-6">Website Settings</h2>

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

      <div className="bg-white rounded-xl p-6 shadow-[0_8px_30px_rgba(29,53,87,0.06)]">
        {loading ? (
          <p className="text-sm text-[#66758a]">Loading settings…</p>
        ) : (
          <form onSubmit={submitSettings} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(labels).map(([key, label]) => (
              <div key={key}>
                <label className="block text-sm font-medium text-[#18263b] mb-1">
                  {label}
                </label>
                <input
                  className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
                  value={settings[key] || ''}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                />
              </div>
            ))}
            <div className="md:col-span-2 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="btn-oak-primary px-4 py-2 rounded-lg text-sm cursor-pointer disabled:opacity-60"
              >
                {saving ? 'Saving…' : 'Save Settings'}
              </button>
            </div>
          </form>
        )}
      </div>

      <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 text-sm">
        For production, configure HTTPS, backups and a unique administrator password. The initial login password must be changed immediately.
      </div>

      <div className="bg-white rounded-xl p-6 mt-6 shadow-[0_8px_30px_rgba(29,53,87,0.06)]">
        <h5 className="text-lg font-bold text-[#18263b] mb-3">Change Admin Password</h5>
        {pwFlash ? (
          <div
            className={`mb-4 rounded-lg px-4 py-3 text-sm border ${
              pwFlash.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {pwFlash.message}
          </div>
        ) : null}
        <form onSubmit={submitPassword} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              Current Password *
            </label>
            <input
              type="password"
              required
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#18263b] mb-1">
              New Password * (min 6 chars)
            </label>
            <input
              type="password"
              required
              minLength={6}
              className="w-full rounded-lg border border-[#d6deea] bg-white px-3 py-2 text-[#18263b]"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={pwSaving}
              className="px-4 py-2 rounded-lg text-sm font-semibold border border-[#1976ee] text-[#1976ee] hover:bg-[#1976ee] hover:text-white cursor-pointer disabled:opacity-60"
            >
              {pwSaving ? 'Updating…' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
