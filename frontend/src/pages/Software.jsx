import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, mediaUrl } from '../api';
import PageHero from '../components/PageHero';
import { usePageTitle } from '../site';

export default function Software() {
  usePageTitle('Software Library');
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .software()
      .then((data) => {
        setItems(data.software || []);
        setCategories(data.categories || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const needle = query.trim().toLowerCase();
  const visible = items.filter((item) => {
    const name = item.name.toLowerCase();
    const desc = (item.shortDescription || '').toLowerCase();
    return (
      (name.includes(needle) || desc.includes(needle)) &&
      (!category || item.categoryName === category)
    );
  });

  async function download(item) {
    setNotice(null);
    try {
      const data = await api.download(item.id);
      window.open(data.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setNotice({ id: item.id, message: err.message });
    }
  }

  return (
    <>
      <PageHero eyebrow="Software Library" title="Tools to learn, create & build">
        <p className="text-[#a9b8cd] mb-0">
          Find essential software for development, databases, creative work, networking and productivity.
        </p>
      </PageHero>

      <section className="py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {error ? (
            <div className="mb-6 rounded-xl bg-red-500/15 border border-red-400/30 text-red-200 px-4 py-3">
              {error}
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6">
            <div className="md:col-span-8">
              <input
                id="softwareSearch"
                className="oak-input w-full min-h-[52px] px-4 rounded-xl text-base"
                placeholder="Search software..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <div className="md:col-span-4">
              <select
                id="categoryFilter"
                className="oak-input w-full min-h-[52px] px-4 rounded-xl text-base"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? <p className="text-[#a9b8cd]">Loading software…</p> : null}
          {!loading && items.length === 0 ? (
            <p className="text-[#a9b8cd]">No software has been published yet.</p>
          ) : null}
          {!loading && items.length > 0 && visible.length === 0 ? (
            <p className="text-[#a9b8cd]">No software matches your search.</p>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((item) => (
              <article
                className="oak-card oak-card-hover software-card flex flex-col md:min-h-[270px] p-5 md:p-[25px] h-full"
                key={item.id}
              >
                <div className="flex items-center gap-3 mb-3">
                  {item.logo ? (
                    <img
                      className="h-[54px] w-[54px] shrink-0 object-contain rounded-[13px] bg-[#f4f7fb] p-[7px]"
                      src={mediaUrl(item.logo)}
                      alt={item.name}
                    />
                  ) : (
                    <div className="h-[54px] w-[54px] shrink-0 grid place-items-center rounded-[13px] bg-[#f4f7fb] text-[#0b1b30] font-extrabold text-[1.15rem]">
                      {item.name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h5 className="text-[1.12rem] leading-[1.3] font-bold text-[#f4f8ff] mb-1">
                      {item.name}
                    </h5>
                    <span className="inline-block text-[0.72rem] text-[#75d8ff] bg-[rgba(38,142,255,0.13)] px-[10px] py-[4px] rounded-full">
                      {item.categoryName || 'Software'}
                    </span>
                  </div>
                </div>

                <p className="text-[#a9b8cd] text-[0.94rem] leading-[1.65] flex-1 my-4">
                  {item.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  <button
                    type="button"
                    className="btn-oak-primary rounded-lg px-3 py-2 text-[0.82rem] font-semibold whitespace-nowrap cursor-pointer"
                    onClick={() => download(item)}
                  >
                    Download
                  </button>
                  <Link
                    className="btn-oak-outline rounded-lg px-3 py-2 text-[0.82rem] font-semibold whitespace-nowrap"
                    to={`/software/${item.id}`}
                  >
                    Introduction
                  </Link>
                  {item.youtubeUrl ? (
                    <a
                      className="btn-oak-outline rounded-lg px-3 py-2 text-[0.82rem] font-semibold whitespace-nowrap"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={item.youtubeUrl}
                    >
                      Video Tutorial
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="Tutorial link will be added by the administrator"
                      className="btn-oak-outline rounded-lg px-3 py-2 text-[0.82rem] font-semibold whitespace-nowrap opacity-40 cursor-not-allowed"
                    >
                      Video Tutorial
                    </button>
                  )}
                </div>

                {notice?.id === item.id ? (
                  <p className="text-sm text-amber-300 mt-3 mb-0">{notice.message}</p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
