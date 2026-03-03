'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projectTypes = [
  'Faire-part de mariage',
  'Faire-part de naissance',
  "Cartons d'invitation",
  'Cartes de visite',
  'Livrets de messe',
  'Menus & cartons de table',
  'Cartes de correspondance',
  'Souvenirs de communion',
  'Autre',
];

type FormState = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  honeypot: string;
};

type FormErrors = Partial<Record<keyof FormState | 'root', string>>;

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  projectType: projectTypes[0],
  message: '',
  honeypot: '',
};

export function ContactForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [errors, setErrors] = useState<FormErrors>({});

  useGSAP(
    () => {
      const children = sectionRef.current?.querySelectorAll('.animate-in');
      if (!children?.length) return;
      gsap.set(children, { opacity: 0, y: 20 });
      gsap.to(children, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('success');
        setForm(EMPTY_FORM);
        return;
      }

      const data = await res.json();

      if (res.status === 400 || res.status === 429 || res.status === 500) {
        setErrors({ [data.field]: data.message });
      } else {
        setErrors({ root: 'Une erreur est survenue. Veuillez réessayer.' });
      }
    } catch {
      setErrors({ root: 'Une erreur est survenue. Veuillez réessayer.' });
    } finally {
      setStatus((prev) => (prev === 'success' ? 'success' : 'idle'));
    }
  };

  const inputClass =
    'border-b border-zinc-300 bg-transparent py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-900 transition-colors duration-200 w-full';

  const labelClass = 'text-[10px] tracking-[0.2em] uppercase text-zinc-600';

  return (
    <div ref={sectionRef}>
      <p className="animate-in text-[10px] tracking-[0.25em] uppercase text-zinc-400 mb-6">
        Soumettre un projet
      </p>
      <h2 className="animate-in font-serif text-3xl md:text-4xl lg:text-5xl text-zinc-950 tracking-tight leading-snug mb-8">
        Parlons de
        <br />
        votre projet
      </h2>

      {status === 'success' ? (
        <div className="py-14 border-t border-zinc-100">
          <p className="font-serif text-2xl text-zinc-900 mb-4">
            Message envoyé.
          </p>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
            Merci pour votre message. Nous reviendrons vers vous dans les plus
            brefs délais.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Honeypot — invisible to humans, visible to bots */}
          <div
            aria-hidden="true"
            className="absolute opacity-0 pointer-events-none -z-10 h-0 overflow-hidden"
            tabIndex={-1}
          >
            <input
              type="text"
              name="website"
              autoComplete="off"
              tabIndex={-1}
              value={form.honeypot}
              onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
            />
          </div>

          <div className="animate-in grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className={labelClass}>
                Nom complet <span className="text-zinc-400">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
                placeholder="Sophie Dupont"
              />
              {errors.name && (
                <p className="text-[11px] tracking-wide text-red-400 mt-1">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className={labelClass}>
                Email <span className="text-zinc-400">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
                placeholder="sophie@exemple.com"
              />
              {errors.email && (
                <p className="text-[11px] tracking-wide text-red-400 mt-1">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="animate-in grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-phone" className={labelClass}>
                Téléphone
              </label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={30}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
                placeholder="02 512 18 71"
              />
              {errors.phone && (
                <p className="text-[11px] tracking-wide text-red-400 mt-1">
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-project-type" className={labelClass}>
                Type de projet <span className="text-zinc-400">*</span>
              </label>
              <div className="relative">
                <select
                  id="contact-project-type"
                  name="projectType"
                  autoComplete="off"
                  required
                  value={form.projectType}
                  onChange={(e) =>
                    setForm({ ...form, projectType: e.target.value })
                  }
                  className={`${inputClass} appearance-none cursor-pointer pr-8`}
                >
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              {errors.projectType && (
                <p className="text-[11px] tracking-wide text-red-400 mt-1">
                  {errors.projectType}
                </p>
              )}
            </div>
          </div>

          <div className="animate-in flex flex-col gap-2">
            <label htmlFor="contact-message" className={labelClass}>
              Message <span className="text-zinc-400">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              autoComplete="off"
              required
              rows={4}
              maxLength={2000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${inputClass} resize-none`}
              placeholder="Décrivez votre projet, l'occasion, la quantité approximative…"
            />
            <div className="flex items-start justify-between gap-4">
              {errors.message ? (
                <p className="text-[11px] tracking-wide text-red-400">
                  {errors.message}
                </p>
              ) : (
                <span />
              )}
              <p className="text-[11px] text-zinc-400 tabular-nums shrink-0">
                {form.message.length} / 2000
              </p>
            </div>
          </div>

          {errors.root && (
            <div className="border-l-2 border-red-300 pl-4">
              <p className="text-sm text-zinc-500 leading-relaxed">
                {errors.root}{' '}
                <Link
                  href="mailto:info@papeterieanglaise.com"
                  className="text-zinc-900 underline underline-offset-2 hover:text-zinc-600 transition-colors"
                >
                  info@papeterieanglaise.com
                </Link>
              </p>
            </div>
          )}

          <div className="animate-in mt-2">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="group inline-flex items-center gap-4 px-8 py-4 bg-zinc-900 text-white text-[12px] tracking-[0.18em] uppercase font-semibold hover:bg-primary transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? 'Envoi en cours…' : 'Envoyer le message'}
              {status !== 'loading' && (
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
