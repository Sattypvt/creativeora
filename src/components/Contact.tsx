import { useState, type FormEvent } from 'react';
import {
  MessageCircle,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import {
  site,
  whatsappLink,
  serviceOptions,
  budgetRanges,
} from '@/content';
import { Reveal, SectionHeading } from '@/components/ui/Section';

type Status = 'idle' | 'sending' | 'success' | 'error';

const initialForm = {
  name: '',
  businessName: '',
  phone: '',
  email: '',
  service: serviceOptions[0],
  budget: budgetRanges[5],
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>('idle');

  const set = (key: keyof typeof initialForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('enquiries').insert({
      name: form.name.trim(),
      business_name: form.businessName.trim() || null,
      phone: form.phone.trim(),
      email: form.email.trim(),
      service: form.service,
      budget: form.budget,
      message: form.message.trim(),
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(initialForm);
  }

  const waPrefill = [
    'Hi Creativeora! New project enquiry:',
    form.name && `Name: ${form.name}`,
    form.businessName && `Business: ${form.businessName}`,
    form.service && `Service needed: ${form.service}`,
    form.budget && `Budget: ${form.budget}`,
    form.message && `Details: ${form.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-violet-600/12 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <SectionHeading
          label="Contact"
          title={
            <>
              Tell us about <span className="text-gradient">your project</span>
            </>
          }
          description="Fill in the form and we'll get back to you within 24 hours — or reach us instantly on WhatsApp."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5">
              <div className="card-glass p-7">
                <h3 className="font-display text-lg font-semibold">Get in touch directly</h3>
                <p className="mt-2 text-sm text-slate-400">
                  The fastest way to reach us is WhatsApp — messages are usually answered within
                  minutes during business hours.
                </p>

                <div className="mt-6 space-y-3.5 text-sm">
                  <a
                    href={whatsappLink(waPrefill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-white">WhatsApp</span>
                      <span className="text-slate-400">{site.phoneDisplay}</span>
                    </span>
                  </a>

                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-500/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-white">Email</span>
                      <span className="break-all text-slate-400">{site.email}</span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-600/15 to-blue-600/15 p-7">
                <h3 className="font-display text-base font-semibold">Prefer the form?</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Submit the enquiry form and we&apos;ll respond within 24 hours with next steps and
                  a tailored suggestion for your business.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="card-glass p-7 sm:p-9">
              {status === 'success' ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center gap-4 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15">
                    <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold">Enquiry received!</h3>
                  <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours. For a
                    faster reply, message us on WhatsApp.
                  </p>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappLink(waPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !py-2.5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="btn-secondary !py-2.5"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
                  <div>
                    <label htmlFor="name" className="field-label">Name *</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Your full name"
                      className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessName" className="field-label">Business name</label>
                    <input
                      id="businessName"
                      type="text"
                      value={form.businessName}
                      onChange={set('businessName')}
                      placeholder="Your business (if any)"
                      className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="field-label">Phone number *</label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={set('phone')}
                      placeholder="+91 84939 44738"
                      className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">Email *</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      className="field"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="field-label">Service required *</label>
                    <select id="service" value={form.service} onChange={set('service')} className="field">
                      {serviceOptions.map((option) => (
                        <option key={option} value={option} className="bg-night-800">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="field-label">Budget range</label>
                    <select id="budget" value={form.budget} onChange={set('budget')} className="field">
                      {budgetRanges.map((option) => (
                        <option key={option} value={option} className="bg-night-800">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="field-label">Project description *</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={set('message')}
                      placeholder="Tell us about your business and what you need..."
                      className="field resize-y"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200 sm:col-span-2" role="alert">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      Something went wrong while sending your enquiry. Please try again, or reach us
                      directly on WhatsApp.
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Enquiry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
