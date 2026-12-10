import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import PageHero from '../components/PageHero';
import { usePageTitle } from '../site';

export default function Services() {
  usePageTitle('Our IT Services');
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .services()
      .then((data) => setServices(data.services || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const groups = [];
  const grouped = new Map();
  for (const service of services) {
    const name = service.categoryName || 'IT Services';
    if (!grouped.has(name)) {
      grouped.set(name, []);
      groups.push(name);
    }
    grouped.get(name).push(service);
  }

  return (
    <>
      <PageHero eyebrow="OakTech-Buddy services" title="Our IT Services">
        <p className="text-[#a9b8cd] mb-0">
          End-to-end technology support, infrastructure and digital development for businesses and institutions.
        </p>
      </PageHero>

      <section className="py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {error ? (
            <div className="mb-6 rounded-xl bg-red-500/15 border border-red-400/30 text-red-200 px-4 py-3">
              {error}
            </div>
          ) : null}
          {loading ? <p className="text-[#a9b8cd]">Loading services…</p> : null}

          {groups.map((name) => (
            <div className="mb-12 last:mb-0" key={name}>
              <h2 className="text-2xl font-bold text-[#eaf2ff] mb-6">{name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {grouped.get(name).map((service) => (
                  <div className="oak-card oak-card-hover p-6 flex flex-col h-full" key={service.id}>
                    <div className="w-[46px] h-[46px] grid place-items-center rounded-[13px] bg-[rgba(44,151,255,0.14)] text-[#60caff] text-xl mb-4">
                      ✦
                    </div>
                    <h5 className="text-lg font-bold text-[#eaf2ff] mb-2">
                      {service.title}
                    </h5>
                    <p className="text-[#a9b8cd] mb-5 flex-1">{service.description}</p>
                    <div>
                      <Link
                        className="btn-oak-outline inline-block px-3.5 py-2 rounded-lg text-sm font-semibold"
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                      >
                        Get a Quote
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
