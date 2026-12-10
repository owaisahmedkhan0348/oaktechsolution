import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from './api';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState({});
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  const refresh = useCallback(() => {
    api
      .site()
      .then((data) => {
        setSettings(data.settings || {});
        setStats(data.stats || null);
        setError('');
      })
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SiteContext.Provider value={{ settings, stats, error, refresh }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}

export function usePageTitle(title) {
  const { settings } = useSite();
  useEffect(() => {
    const site = settings.siteTitle || 'OakTech Buddy';
    document.title = title ? `${title} | ${site}` : site;
    const description = document.querySelector('meta[name="description"]');
    if (description && settings.tagline) {
      description.setAttribute('content', settings.tagline);
    }
  }, [title, settings.siteTitle, settings.tagline]);
}
