import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.jsx';

const initialForm = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  budget: '',
  message: '',
};

export default function Contact() {
  const { t } = useLanguage();
  const f = t.contact.form;
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  // TODO: replace mailto fallback with a real email integration
  // (e.g. Resend, Formspree, Vercel serverless function) when backend is ready.
  const onSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    const subject = `New project enquiry — ${form.name || 'BWEB Studio'}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company / Brand: ${form.company}`,
      `Project type: ${form.projectType}`,
      `Budget range: ${form.budget}`,
      '',
      'Message:',
      form.message,
    ].join('\n');

    try {
      const url = `mailto:${t.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = url;
    } catch (_) {
      // eslint-disable-next-line no-console
      console.info('[BWEB Studio contact form]', form);
    }

    setTimeout(() => setStatus('sent'), 400);
  };

  return (
    <section className="contact section section--navy" id="contact">
      <div className="container contact__wrap">
        <header className="section__head section__head--light contact__head">
          <h2 className="section__title">{t.contact.title}</h2>
          <p className="section__intro">{t.contact.copy}</p>
          <a className="contact__email" href={`mailto:${t.contact.email}`}>
            {t.contact.email}
          </a>
        </header>

        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <div className="contact-form__row">
            <label className="field">
              <span>{f.name}</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={onChange}
                autoComplete="name"
                required
              />
            </label>
            <label className="field">
              <span>{f.email}</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                required
              />
            </label>
          </div>

          <label className="field">
            <span>{f.company}</span>
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={onChange}
              autoComplete="organization"
            />
          </label>

          <div className="contact-form__row">
            <label className="field">
              <span>{f.projectType}</span>
              <select name="projectType" value={form.projectType} onChange={onChange}>
                <option value="">{f.selectPlaceholder}</option>
                {f.projectTypeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>{f.budget}</span>
              <select name="budget" value={form.budget} onChange={onChange}>
                <option value="">{f.selectPlaceholder}</option>
                {f.budgetOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="field">
            <span>{f.message}</span>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={onChange}
              required
            />
          </label>

          <div className="contact-form__actions">
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : f.send}
            </button>
            {status === 'sent' && <p className="contact-form__success">{f.success}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
