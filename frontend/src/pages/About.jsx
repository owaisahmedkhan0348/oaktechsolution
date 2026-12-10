import PageHero from '../components/PageHero';
import { usePageTitle } from '../site';

const blocks = [
  [
    'Our Mission',
    'Make useful technology resources and dependable IT solutions more accessible.',
  ],
  [
    'Our Vision',
    'Help organizations and learners move forward through practical digital innovation.',
  ],
  [
    'Our Expertise',
    'IT infrastructure, networking, server management, software development and technical support.',
  ],
  [
    'Why Work With Us?',
    'A solution-focused approach, clear communication and services shaped around project requirements.',
  ],
];

export default function About() {
  usePageTitle('About OakTech-Buddy');
  return (
    <>
      <PageHero eyebrow="Who we are" title="About OakTech-Buddy">
        <p className="text-[#a9b8cd] mb-0">
          A technology-focused software house delivering practical IT and digital solutions.
        </p>
      </PageHero>

      <section className="py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="oak-card p-6 mb-6">
            <p className="text-[#a9b8cd] mb-0">
              OakTech-Buddy is a technology-focused software house dedicated to providing modern IT solutions, software development, networking infrastructure, server management, security systems and digital services. Through OakTech Software Hub, we aim to provide useful software resources and technology guidance while promoting our professional IT services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blocks.map(([title, text]) => (
              <div className="oak-card oak-card-hover p-6 h-full" key={title}>
                <h4 className="text-xl font-bold text-[#eaf2ff] mb-2">{title}</h4>
                <p className="text-[#a9b8cd] mb-0">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
