import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, mediaUrl } from '../api';
import PageHero from '../components/PageHero';
import { usePageTitle } from '../site';

export default function SoftwareDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  usePageTitle(item?.name || 'Software');

  useEffect(() => {
    setLoading(true);
    setError('');
    setNotice('');
    api
      .softwareItem(id)
      .then((data) => setItem(data.software))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function download() {
    setNotice('');
    try {
      const data = await api.download(item?.id || id);
      window.open(data.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setNotice(err.message);
    }
  }

  if (loading) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#a9b8cd]">Loading…</p>
        </div>
      </section>
    );
  }

  if (error || !item) {
    return (
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#a9b8cd] mb-3">{error || 'Software not found.'}</p>
          <Link className="text-[#52caff] hover:underline" to="/software">
            Back to the library
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero eyebrow={item.categoryName || 'Software'} title={item.name}>
        {item.logo ? (
          <img
            className="h-14 w-14 object-contain rounded-[13px] bg-[#f4f7fb] p-1.5 mb-4"
            src={mediaUrl(item.logo)}
            alt={item.name}
          />
        ) : null}
        <p className="text-[#a9b8cd] mb-5">{item.shortDescription}</p>
        <div className="flex gap-2 flex-wrap">
          <button
            type="button"
            className="btn-oak-primary px-4 py-2 rounded-lg text-sm cursor-pointer"
            onClick={download}
          >
            Download
          </button>
          {item.youtubeUrl ? (
            <a
              className="btn-oak-outline px-4 py-2 rounded-lg text-sm font-semibold"
              target="_blank"
              rel="noopener noreferrer"
              href={item.youtubeUrl}
            >
              Video Tutorial
            </a>
          ) : null}
        </div>
        {notice ? <p className="text-amber-300 mt-3 mb-0">{notice}</p> : null}
        <Link className="text-[#a9b8cd] hover:text-[#5bcaff] text-sm inline-block mt-4" to="/software">
          ← Software Library
        </Link>
      </PageHero>

      <section className="py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <div className="oak-card p-6">
                <h3 className="text-2xl font-bold text-[#eaf2ff] mb-3">
                  Software Introduction
                </h3>
                <div className="text-[#a9b8cd] whitespace-pre-wrap">
                  {item.introduction || 'Introduction will be added soon.'}
                </div>
                <hr className="border-white/15 my-6" />
                <h3 className="text-2xl font-bold text-[#eaf2ff] mb-3">
                  Download &amp; Installation Guide
                </h3>
                <div className="text-[#a9b8cd] whitespace-pre-wrap">
                  {item.installationGuide ||
                    '1. Download the installer from the official or authorized source.'}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="oak-card p-6">
                <h5 className="text-lg font-bold text-[#eaf2ff] mb-2">
                  Before you install
                </h5>
                <p className="text-[#a9b8cd] text-sm mb-4">
                  Download software only from official publishers or authorized sources. Review system requirements and license terms before installation.
                </p>
                <Link
                  to="/download-guide"
                  className="btn-oak-outline inline-block px-3.5 py-2 rounded-lg text-sm font-semibold"
                >
                  General Download Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
