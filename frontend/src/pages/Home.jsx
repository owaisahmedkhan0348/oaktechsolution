import { Link } from 'react-router-dom';
import { usePageTitle, useSite } from '../site';

const features = [
  ['✦', 'Professional IT Solutions'],
  ['⌘', 'Software & Application Development'],
  ['◈', 'Reliable Technical Support'],
  ['⌁', 'Network & Server Infrastructure'],
  ['◎', 'Modern Digital Solutions'],
  ['▣', 'Customized Business Solutions'],
];

export default function Home() {
  usePageTitle('Welcome');
  const { stats } = useSite();

  return (
    <>
      <section className="hero py-[70px] md:py-[100px] pb-[70px] md:pb-[90px] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="eyebrow mb-3">Created &amp; Powered by OakTech-Buddy</div>
              <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[1.08] tracking-[-1px] md:tracking-[-2px] text-[#eaf2ff]">
                Welcome to <span className="text-[#52caff]">OakTech</span> Buddy
              </h1>
              <p className="mt-6 text-[#b8c8dc] max-w-[720px] text-[1.1rem]">
                Your One-Stop Destination for Essential Software &amp; Professional IT Solutions.
              </p>
              <p className="mt-4 text-[#b8c8dc] max-w-[720px] text-[1.1rem]">
                OakTech Buddy is a platform powered by OakTech-Buddy, providing essential software resources, IT solutions, technology services and digital development services for individuals, businesses and educational institutions.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link
                  className="btn-oak-primary px-6 py-3 rounded-lg text-base"
                  to="/software"
                >
                  Explore Software
                </Link>
                <Link
                  className="btn-oak-outline px-6 py-3 rounded-lg text-base font-semibold"
                  to="/services"
                >
                  Explore Our IT Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="oak-card p-7">
                <div className="eyebrow">Technology partner</div>
                <h3 className="mt-2 text-2xl font-bold text-[#eaf2ff]">
                  Software. Infrastructure. Innovation.
                </h3>
                <p className="mt-2 text-[#a9b8cd]">
                  Practical technology resources and solutions to help teams learn, build and grow.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <div className="text-[2rem] font-extrabold text-[#61d2ff]">
                      {stats ? `${stats.software}+` : '30+'}
                    </div>
                    <small className="text-[#a9b8cd]">Software resources</small>
                  </div>
                  <div>
                    <div className="text-[2rem] font-extrabold text-[#61d2ff]">
                      {stats ? stats.serviceAreas : '6'}
                    </div>
                    <small className="text-[#a9b8cd]">Service areas</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow">The OakTech advantage</div>
            <h2 className="text-[clamp(1.8rem,3vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-1px] mt-2 text-[#eaf2ff]">
              Why Choose OakTech-Buddy?
            </h2>
            <p className="text-[#a9b8cd] mt-2">
              Technology support and digital services for modern organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map(([icon, title]) => (
              <div className="oak-card oak-card-hover p-6 h-full" key={title}>
                <div className="w-[46px] h-[46px] grid place-items-center rounded-[13px] bg-[rgba(44,151,255,0.14)] text-[#60caff] text-xl mb-4">
                  {icon}
                </div>
                <h5 className="text-lg font-semibold text-[#eaf2ff] mb-2">{title}</h5>
                <p className="text-[#a9b8cd] mb-0">
                  Thoughtful, practical technology services designed around your operational needs.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b1b30] py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eyebrow">Ready to get started?</div>
          <h2 className="text-[clamp(1.8rem,3vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-1px] mt-2 text-[#eaf2ff]">
            Build something better with OakTech-Buddy.
          </h2>
          <p className="text-[#a9b8cd] mt-2 mb-4">
            Explore our software library or tell us about your IT project.
          </p>
          <Link className="btn-oak-primary inline-block px-5 py-2.5 rounded-lg text-sm" to="/contact">
            Contact Our Team
          </Link>
        </div>
      </section>
    </>
  );
}
