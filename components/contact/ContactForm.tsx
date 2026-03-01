'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
};

export function ContactForm() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    projectType: projectTypes[0],
    message: '',
  });
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        projectType: projectTypes[0],
        message: '',
      });
    } catch {
      setStatus('error');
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
          <div className="animate-in grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex flex-col gap-2">
              <label className={labelClass}>
                Nom complet <span className="text-zinc-400">*</span>
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
                placeholder="Sophie Dupont"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className={labelClass}>
                Email <span className="text-zinc-400">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
                placeholder="sophie@exemple.com"
              />
            </div>
          </div>

          <div className="animate-in grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <div className="flex flex-col gap-2">
              <label className={labelClass}>Téléphone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputClass}
                placeholder="02 512 18 71"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className={labelClass}>
                Type de projet <span className="text-zinc-400">*</span>
              </label>
              <div className="relative">
                <select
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
            </div>
          </div>

          <div className="animate-in flex flex-col gap-2">
            <label className={labelClass}>
              Message <span className="text-zinc-400">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${inputClass} resize-none`}
              placeholder="Décrivez votre projet, l'occasion, la quantité approximative…"
            />
          </div>

          {status === 'error' && (
            <p className="text-sm text-red-500">
              Une erreur est survenue. Veuillez réessayer ou nous écrire
              directement à{' '}
              <a
                href="mailto:info@papeterieanglaise.com"
                className="underline underline-offset-2"
              >
                info@papeterieanglaise.com
              </a>
              .
            </p>
          )}

          <div className="animate-in mt-18">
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
