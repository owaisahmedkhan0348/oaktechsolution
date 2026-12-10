import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import PageHero from '../components/PageHero';
import { usePageTitle, useSite } from '../site';

export default function Contact() {
  usePageTitle('Contact Us');
  const { settings } = useSite();
  const [params] = useSearchParams();
  const preset = params.get('service') || '';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preset);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setService(preset);
  }, [preset]);

  const whatsapp = String(settings.whatsappNumber || '').replace(/\D+/g, '');

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setSending(true);
    try {
      const data = await api.enquiry({ name, email, phone, service, message });
      setSuccess(data.message);
      setName('');
      setEmail('');
      setPhone('');
      setService('');
      setMessage('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHero eyebrow="Let's talk" title="Contact OakTech-Buddy">
        <p className="text-[#a9b8cd] mb-0">
          Tell us what you need. Our team can discuss the next steps with you.
        </p>
      </PageHero>

      <section className="py-[55px] md:py-[76px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <div className="oak-card p-6">
                {success ? (
                  <div className="mb-4 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 px-4 py-3">
                    {success}
                  </div>
                ) : null}
                {error ? (
                  <div className="mb-4 rounded-xl bg-red-500/15 border border-red-400/30 text-red-200 px-4 py-3">
                    {error}
                  </div>
                ) : null}

                <form onSubmit={submit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#eaf2ff] mb-1.5" htmlFor="name">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        className="oak-input w-full px-3.5 py-2.5"
                        required
                        maxLength={120}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#eaf2ff] mb-1.5" htmlFor="email">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        className="oak-input w-full px-3.5 py-2.5"
                        type="email"
                        required
                        maxLength={190}
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#eaf2ff] mb-1.5" htmlFor="phone">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        className="oak-input w-full px-3.5 py-2.5"
                        maxLength={40}
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#eaf2ff] mb-1.5" htmlFor="service">
                        Service Required
                      </label>
                      <input
                        id="service"
                        className="oak-input w-full px-3.5 py-2.5"
                        maxLength={160}
                        placeholder="Select or describe a service"
                        value={service}
                        onChange={(event) => setService(event.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[#eaf2ff] mb-1.5" htmlFor="message">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        className="oak-input w-full px-3.5 py-2.5"
                        rows={5}
                        required
                        maxLength={5000}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <button
                        className="btn-oak-primary px-5 py-2.5 rounded-lg text-sm cursor-pointer disabled:opacity-60"
                        disabled={sending}
                      >
                        {sending ? 'Sending…' : 'Submit Enquiry'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="oak-card p-6 h-full">
                <h4 className="text-xl font-bold text-[#eaf2ff] mb-4">Contact Details</h4>
                <p className="text-[#a9b8cd] mb-3">
                  Email: {settings.businessEmail || 'Add business email in admin settings'}
                </p>
                <p className="text-[#a9b8cd] mb-3">
                  Phone / WhatsApp: {settings.whatsappNumber || 'Add WhatsApp number in admin settings'}
                </p>
                <p className="text-[#a9b8cd] mb-5">
                  Office: {settings.officeAddress || 'Add office address in admin settings'}
                </p>
                {whatsapp ? (
                  <a
                    className="inline-block bg-[#20b968] hover:bg-[#1aa45b] text-[#04170d] font-bold px-4 py-2.5 rounded-lg transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://wa.me/${whatsapp}`}
                  >
                    Chat on WhatsApp
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
