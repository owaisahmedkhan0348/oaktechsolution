import PageHero from '../components/PageHero';
import { usePageTitle } from '../site';

export function Privacy() {
  usePageTitle('Privacy Policy');
  return (
    <section className="py-[55px] md:py-[76px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#eaf2ff] mb-4">
          Privacy Policy
        </h1>
        <p className="text-[#a9b8cd]">
          Information submitted through the contact form is used to respond to your enquiry. Do not submit passwords or sensitive personal information. The site administrator should adapt this policy to the actual hosting, analytics and data-retention practices before launch.
        </p>
      </div>
    </section>
  );
}

export function Terms() {
  usePageTitle('Terms & Conditions');
  return (
    <section className="py-[55px] md:py-[76px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#eaf2ff] mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-[#a9b8cd]">
          Software names and trademarks belong to their respective owners. Users are responsible for complying with publisher licensing terms. OakTech-Buddy should verify all configured download links and software redistribution rights before publication.
        </p>
      </div>
    </section>
  );
}

export function DownloadGuide() {
  usePageTitle('Download Guide');
  return (
    <>
      <PageHero eyebrow="Help centre" title="Download & Installation Guide">
        <p className="text-[#a9b8cd] mb-0">
          Simple guidance for installing software safely.
        </p>
      </PageHero>
      <section className="py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="oak-card p-6">
            <h3 className="text-2xl font-bold text-[#eaf2ff] mb-4">
              General steps (Roman Urdu)
            </h3>
            <ol className="list-decimal pl-5 space-y-2 text-[#a9b8cd] mb-4">
              <li>Software ke card par Download button par click karein.</li>
              <li>Publisher ki official website ya configured authorized download page open hoga.</li>
              <li>Apne operating system ke mutabiq installer select karein.</li>
              <li>Download complete hone ke baad file ko antivirus se scan karein.</li>
              <li>Installer par right-click karke zaroorat ke mutabiq Run as administrator select karein.</li>
              <li>License terms aur installation options parh kar setup complete karein.</li>
              <li>Installation ke baad software open karein aur available updates install karein.</li>
            </ol>
            <p className="text-sm text-[#a9b8cd] mb-0">
              Note: Third-party/MEGA links should only be used when the administrator has verified that the files are authorized, safe and properly licensed.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
