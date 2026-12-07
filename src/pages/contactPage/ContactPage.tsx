import { FocusEvent, FormEvent, useEffect, useRef, useState } from 'react';

import LevelPageLayout from '@/components/levelPageLayout/LevelPageLayout';
import Icon from '@/components/shared/Icon';

import { profile } from '@/constants/PortfolioData';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';
type FieldName = 'name' | 'email' | 'topic' | 'message';
type FieldErrors = Partial<Record<FieldName, string>>;

// messages are posted to the Cloudflare Worker in worker/index.ts, which emails them on
const CONTACT_ENDPOINT = '/api/contact';

const FIELD_ORDER: FieldName[] = ['name', 'email', 'topic', 'message'];

// plain-language messages that say what to do, shown next to the field
const validateField = (name: FieldName, value: string): string | undefined => {
  const trimmed = value.trim();
  switch (name) {
    case 'name':
      return trimmed ? undefined : 'Please tell me your name.';
    case 'email':
      if (!trimmed) return 'Please add your email so I can reply.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? undefined
        : 'That email looks incomplete. It should look like name@example.com.';
    case 'topic':
      return trimmed ? undefined : 'Please pick what the message is about.';
    case 'message':
      return trimmed.length >= 10
        ? undefined
        : 'Please write a little more (at least 10 characters).';
  }
};

const ContactPage = () => {
  const [status, setStatus] = useState<FormStatus>('idle'),
    [errors, setErrors] = useState<FieldErrors>({}),
    successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'sent') {
      successRef.current?.focus();
    }
  }, [status]);

  const fieldProps = (name: FieldName) => ({
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onBlur: (event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      // only re-check fields that already show an error, so nobody is scolded mid-typing
      if (errors[name]) {
        setErrors((current) => ({ ...current, [name]: validateField(name, event.target.value) }));
      }
    },
    onChange: () => {
      if (errors[name]) {
        setErrors((current) => ({ ...current, [name]: undefined }));
      }
    },
  });

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <span className="field-error" id={`${name}-error`}>
        {errors[name]}
      </span>
    ) : null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget,
      formData = new FormData(form),
      data: Record<string, string> = {};

    formData.forEach((value, key) => {
      data[key] = String(value);
    });

    const nextErrors: FieldErrors = {};
    FIELD_ORDER.forEach((name) => {
      const message = validateField(name, data[name] ?? '');
      if (message) nextErrors[name] = message;
    });
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`);
      }
      form.reset();
      setStatus('sent');
    } catch {
      // the form keeps everything that was typed, so trying again costs nothing
      setStatus('error');
    }
  };

  return (
    <LevelPageLayout levelId="contact">
      <div className="card-row">
        <section className="card card--wide" aria-labelledby="send-message">
          <h2 id="send-message">Send a message</h2>
          <p>
            Hiring, collaborating, or just want to talk systems? Drop me a line. All fields are
            required.
          </p>

          {status === 'sent' ? (
            <div
              className="form-message form-message--success"
              role="status"
              tabIndex={-1}
              ref={successRef}
            >
              <p>Message sent. Thank you, I'll get back to you soon.</p>
              <button
                className="button button--outline button--small"
                type="button"
                onClick={() => setStatus('idle')}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              name="contact"
              method="POST"
              action={CONTACT_ENDPOINT}
              noValidate
              onSubmit={handleSubmit}
            >
              {/* honeypot: hidden from people, filled in only by bots */}
              <p className="visually-hidden">
                <label>
                  Don't fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <div className="contact-form__row">
                <label>
                  Your name
                  <input type="text" autoComplete="name" required {...fieldProps('name')} />
                  {fieldError('name')}
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="name@example.com"
                    required
                    {...fieldProps('email')}
                  />
                  {fieldError('email')}
                </label>
              </div>
              <label>
                What's it about?
                <select defaultValue="" required {...fieldProps('topic')}>
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  <option>A job opportunity</option>
                  <option>A speaking invite</option>
                  <option>A collaboration</option>
                  <option>Just saying hi</option>
                </select>
                {fieldError('topic')}
              </label>
              <label>
                Message
                <span className="field-hint" id="message-hint" aria-hidden="true">
                  A sentence or two is plenty (at least 10 characters).
                </span>
                <textarea
                  rows={5}
                  required
                  {...fieldProps('message')}
                  aria-describedby={errors.message ? 'message-hint message-error' : 'message-hint'}
                />
                {fieldError('message')}
              </label>
              {status === 'error' && (
                <p className="form-message form-message--error" role="alert">
                  Your message didn't go through, but everything you typed is still here. Please try
                  again in a moment, or message me on{' '}
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  .
                </p>
              )}
              <button className="button" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <Icon name="send" size={18} />
              </button>
            </form>
          )}
        </section>

        <div className="contact-side">
          <section className="card">
            <h2>Find me</h2>
            <ul className="contact-links">
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`}>
                    <Icon name="mail" />
                    {profile.email}
                  </a>
                </li>
              )}
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <Icon name="linkedin" />
                  linkedin.com/{profile.linkedinHandle}
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Icon name="github" />
                  github.com/{profile.githubHandle}
                </a>
              </li>
              <li>
                <span>
                  <Icon name="mapPin" />
                  {profile.location}
                </span>
              </li>
            </ul>
          </section>
          <section className="card card--training">
            <h2>Open to new roles</h2>
            <p>{profile.availability}</p>
            {profile.cvUrl && (
              <a className="button button--outline" href={profile.cvUrl} download>
                <Icon name="download" size={18} />
                Download CV
              </a>
            )}
          </section>
        </div>
      </div>
    </LevelPageLayout>
  );
};

export default ContactPage;
