import { useState } from 'react';
import { useToast } from '../../../../app/providers/ToastProvider';
import { Button } from '../../../../components/common/Button/Button';
import { CtaSection } from '../../../../components/shared/CtaTitle/CtaTitle';
import { SITE_META } from '../../../../data/siteData';
import { submitForm } from '../../../../lib/submitForm';
import { CONTACT_PILLS } from '../../data/homeData';
import './Contact.css';

const INITIAL_FORM = {
  services: [],
  name: '',
  email: '',
  company: '',
  message: '',
};

const INITIAL_ERRORS = {
  name: false,
  email: false,
  message: false,
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [sending, setSending] = useState(false);
  const { showToast } = useToast();

  const toggleService = (val) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(val)
        ? prev.services.filter((s) => s !== val)
        : [...prev.services, val],
    }));
  };

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Hidden honeypot field: real visitors never fill it, bots often do
    const honeypot = new FormData(e.currentTarget).get('website_url');
    if (honeypot) return;

    const validName = form.name.trim().length > 0;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    const validMessage = form.message.trim().length > 0;

    setErrors({
      name: !validName,
      email: !validEmail,
      message: !validMessage,
    });

    if (!validName || !validEmail || !validMessage) {
      showToast('Please fill in your name, a valid email and a message.');
      return;
    }

    // Send the labels ("Web app, AI & Automation") rather than internal values, so the sheet reads clearly
    const interests = CONTACT_PILLS.filter((p) => form.services.includes(p.value))
      .map((p) => p.label)
      .join(', ');

    setSending(true);
    try {
      await submitForm('home-enquiry', {
        interests,
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        project: form.message.trim(),
      });
      setForm(INITIAL_FORM);
      setErrors(INITIAL_ERRORS);
      showToast('Thanks! We’ll be in touch within one business day.');
    } catch {
      showToast(`Something went wrong. Please email ${SITE_META.email}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <CtaSection id="contact">
      <div className="tanvox-home-contact-contact-grid">
        <div className="tanvox-home-contact-contact-info tanvox-home-contact-reveal">
          <p>
            Tell us about your idea. We&apos;ll reply within one business day with next steps — no
            sales scripts.
          </p>
          <a href={`mailto:${SITE_META.email}`} className="tanvox-home-contact-contact-mail">
            {SITE_META.email}
          </a>
          <ul className="tanvox-home-contact-contact-points">
            <li>
              <span>✓</span> Free discovery call
            </li>
            <li>
              <span>✓</span> NDA on request
            </li>
            <li>
              <span>✓</span> Estimate within 48 hours
            </li>
          </ul>
        </div>

        <form className="tanvox-home-contact-contact-form tanvox-home-contact-reveal" noValidate onSubmit={handleSubmit}>
          <fieldset className="tanvox-home-contact-field-group">
            <legend>I&apos;m interested in</legend>
            <div className="tanvox-home-contact-pills">
              {CONTACT_PILLS.map((pill) => (
                <label key={pill.value}>
                  <input
                    type="checkbox"
                    name="svc"
                    value={pill.value}
                    checked={form.services.includes(pill.value)}
                    onChange={() => toggleService(pill.value)}
                  />
                  <span>{pill.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="tanvox-home-contact-field-row">
            <label className={`tanvox-home-contact-field${errors.name ? ' tanvox-home-contact-error' : ''}`}>
              <input
                type="text"
                name="name"
                placeholder=" "
                required
                value={form.name}
                onChange={handleFieldChange('name')}
              />
              <span>Your name</span>
            </label>
            <label className={`tanvox-home-contact-field${errors.email ? ' tanvox-home-contact-error' : ''}`}>
              <input
                type="email"
                name="email"
                placeholder=" "
                required
                value={form.email}
                onChange={handleFieldChange('email')}
              />
              <span>Work email</span>
            </label>
          </div>

          <label className="tanvox-home-contact-field">
            <input
              type="text"
              name="company"
              placeholder=" "
              value={form.company}
              onChange={handleFieldChange('company')}
            />
            <span>Company (optional)</span>
          </label>

          <label className={`tanvox-home-contact-field${errors.message ? ' tanvox-home-contact-error' : ''}`}>
            <textarea
              name="message"
              rows={3}
              placeholder=" "
              required
              value={form.message}
              onChange={handleFieldChange('message')}
            />
            <span>Tell us about your project</span>
          </label>

          {/* Honeypot: hidden from people and from screen readers. Bots fill it in and are ignored. */}
          <input
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
          />

          <Button type="submit" variant="primary" block arrow disabled={sending}>
            {sending ? 'Sending…' : 'Send enquiry'}
          </Button>
        </form>
      </div>
    </CtaSection>
  );
}