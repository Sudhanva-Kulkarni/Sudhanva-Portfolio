'use client';

import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { profile } from '@/data/profile';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validated Contact section wired to /api/contact with the neo-brutalist
 * "Transmission Received" success state.
 */
export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name or company (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters about your project or role.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setServerError(
          payload?.error ?? 'Transmission failed. Please email me directly instead.'
        );
        return;
      }

      setFormSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setServerError('Network error while sending transmission. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 max-w-5xl mx-auto">
      <Reveal className="bg-white border-4 border-black shadow-hard-xl p-6 sm:p-8 md:p-12 relative mt-12">
        <div className="absolute -top-8 sm:-top-10 left-2 sm:-left-6 bg-neo-yellow border-4 border-black px-4 sm:px-6 py-2 shadow-hard rotate-[-5deg]">
          <span className="font-black text-lg sm:text-2xl">START A PROJECT</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4 sm:pt-0">
          <div>
            <h2 className="text-5xl sm:text-6xl font-black uppercase mb-6 leading-[0.85]">
              Let&apos;s
              <br />
              Talk
              <br />
              Code.
            </h2>
            <p className="font-mono text-base sm:text-lg mb-8 text-gray-700">
              {profile.contactBlurb}
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 bg-neo-black text-white flex items-center justify-center border-2 border-black">
                  <i className="ri-mail-line text-xl" aria-hidden="true" />
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-base sm:text-xl font-bold hover:bg-neo-blue hover:text-white px-1 transition-colors cursor-hover break-all"
                >
                  {profile.email}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 bg-neo-black text-white flex items-center justify-center border-2 border-black">
                  <i className="ri-phone-line text-xl" aria-hidden="true" />
                </div>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="text-lg sm:text-xl font-bold hover:bg-neo-yellow px-1 transition-colors cursor-hover"
                >
                  {profile.phone}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 bg-neo-black text-white flex items-center justify-center border-2 border-black">
                  <i className="ri-map-pin-line text-xl" aria-hidden="true" />
                </div>
                <span className="text-lg sm:text-xl font-bold">
                  {profile.locationFull}
                </span>
              </div>
            </div>
          </div>

          {formSubmitted ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-16 px-4 text-center bg-gray-50 border-2 border-black flex flex-col items-center justify-center"
            >
              <i
                className="ri-checkbox-circle-fill text-6xl text-neo-green mb-4 block"
                aria-hidden="true"
              />
              <h3 className="text-2xl font-black uppercase">Transmission Received</h3>
              <p className="font-mono text-sm mt-2 text-gray-700">
                System response initialized. I will reach out shortly.
              </p>
              <button
                type="button"
                onClick={() => setFormSubmitted(false)}
                className="mt-6 bg-white border-2 border-black px-4 py-2 font-mono font-bold text-xs shadow-hard-sm hover:bg-neo-yellow transition-colors cursor-hover"
              >
                SEND ANOTHER MESSAGE
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 bg-gray-50 p-6 border-2 border-black"
            >
              <div className="flex flex-col">
                <label
                  htmlFor="contact-name"
                  className="font-mono font-bold mb-1 uppercase text-xs"
                >
                  Identity
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="NAME / COMPANY"
                  required
                  aria-invalid={Boolean(errors.name)}
                  className="bg-white border-2 border-black p-3 font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all cursor-hover"
                />
                {errors.name && (
                  <span className="font-mono text-xs text-neo-red font-bold mt-1">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="contact-email"
                  className="font-mono font-bold mb-1 uppercase text-xs"
                >
                  Coordinates
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="EMAIL ADDRESS"
                  required
                  aria-invalid={Boolean(errors.email)}
                  className="bg-white border-2 border-black p-3 font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all cursor-hover"
                />
                {errors.email && (
                  <span className="font-mono text-xs text-neo-red font-bold mt-1">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="contact-message"
                  className="font-mono font-bold mb-1 uppercase text-xs"
                >
                  Transmission
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="PROJECT DETAILS OR ROLE..."
                  required
                  aria-invalid={Boolean(errors.message)}
                  className="bg-white border-2 border-black p-3 font-bold focus:outline-none focus:bg-neo-yellow focus:shadow-hard-sm transition-all resize-none cursor-hover"
                />
                {errors.message && (
                  <span className="font-mono text-xs text-neo-red font-bold mt-1">
                    {errors.message}
                  </span>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="bg-neo-red/10 border-2 border-neo-red p-3 font-mono text-xs font-bold text-neo-red"
                >
                  {serverError}
                </div>
              )}

              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={prefersReducedMotion || submitting ? undefined : { y: 2 }}
                whileTap={prefersReducedMotion || submitting ? undefined : { y: 4 }}
                className="w-full bg-neo-blue text-white font-black text-xl py-4 border-2 border-black shadow-hard hover:bg-neo-black hover:shadow-none transition-colors cursor-hover disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-black"
              >
                {submitting ? 'TRANSMITTING...' : 'TRANSMIT DATA'}
              </motion.button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
