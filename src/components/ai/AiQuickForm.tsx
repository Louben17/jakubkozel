"use client";

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { track } from '../Consent';

const EASE = [0.22, 1, 0.36, 1] as const;

// stejné názvy jako TOPICS v /api/poptavka
const TOPICS = ['Školení týmu', 'Automatizace', 'Firemní asistent', 'Bezpečnost a pravidla', 'Nevím, kde začít'];
// volba v sekci „Kde začít“ → předvybrané téma
const FROM_PATH: Record<string, string> = {
  nevim: 'Nevím, kde začít',
  chaos: 'Školení týmu',
  prepis: 'Automatizace',
  dotazy: 'Firemní asistent',
  bezpecnost: 'Bezpečnost a pravidla',
};

type Status = 'idle' | 'sending' | 'done' | 'error';

// Rychlý kontakt na stránce AI pro firmy: jméno, e-mail a téma stačí
export default function AiQuickForm({ pathId, result }: { pathId: string; result: string }) {
  const [topics, setTopics] = useState<string[]>([]);
  const touched = useRef(false);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!touched.current && FROM_PATH[pathId]) setTopics([FROM_PATH[pathId]]);
  }, [pathId]);

  const toggle = (t: string) => {
    touched.current = true;
    setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (topics.length === 0 && String(fd.get('message') ?? '').trim().length < 10) {
      setError('Vyberte prosím téma, nebo napište pár slov.');
      setStatus('error');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/poptavka', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'ai',
          name: fd.get('name'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          message: fd.get('message'),
          web: fd.get('web'),
          topics,
          services: ['AI'],
          context: result,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Zprávu se nepodařilo odeslat.');
      track('generate_lead', { services: 'AI', form: 'ai-rychly', topics: topics.join(', ') || 'neuvedeno' });
      setStatus('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Zprávu se nepodařilo odeslat.');
      setStatus('error');
    }
  }

  return (
    <section className="ai-sec" id="rychly-kontakt">
      <div className="aq">
        <div className="aq-intro">
          <p className="eyebrow">Rychlý kontakt</p>
          <h2>Napište, co řešíte. Zbytek probereme.</h2>
          <p>
            Stačí jméno, e-mail a téma. Zpráva mi přijde rovnou do e-mailu a ozvu se co nejdřív. První hovor je nezávazný
            a zjistíme v něm, jestli a kde vám AI ušetří čas.
          </p>
          {result && (
            <p className="aq-result">
              <span aria-hidden="true">✓</span> Přiložím i výsledek vašeho testu: {result.replace('Test připravenosti: ', '')}
            </p>
          )}
        </div>

        <AnimatePresence mode="wait">
          {status === 'done' ? (
            <motion.div
              key="done"
              className="aq-done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
              role="status"
            >
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <motion.circle
                  cx="32"
                  cy="32"
                  r="29"
                  fill="none"
                  stroke="#9B5DE5"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
                <motion.path
                  d="M20 33 L28.5 41.5 L45 24"
                  fill="none"
                  stroke="#9B5DE5"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, delay: 0.5, ease: EASE }}
                />
              </svg>
              <h3>Díky, zpráva je na cestě.</h3>
              <p>Ozvu se vám co nejdřív na e-mail, případně na telefon.</p>
            </motion.div>
          ) : (
            <motion.form key="form" className="aq-form" onSubmit={submit} exit={{ opacity: 0, y: -10 }}>
              <fieldset className="aq-field">
                <legend>S čím potřebujete pomoct</legend>
                <div className="aq-topics">
                  {TOPICS.map((t) => (
                    <button key={t} type="button" className={topics.includes(t) ? 'on' : undefined} aria-pressed={topics.includes(t)} onClick={() => toggle(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="aq-row">
                <label className="aq-field">
                  <span>Jméno *</span>
                  <input name="name" required autoComplete="name" maxLength={120} placeholder="Jan Novák" />
                </label>
                <label className="aq-field">
                  <span>E-mail *</span>
                  <input name="email" type="email" required autoComplete="email" maxLength={160} placeholder="jan@firma.cz" />
                </label>
              </div>
              <label className="aq-field">
                <span>Telefon</span>
                <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="nepovinné, zavolám rychleji" />
              </label>
              <label className="aq-field">
                <span>Zpráva</span>
                <textarea name="message" maxLength={5000} rows={3} placeholder="Nepovinné. Třeba kolik vás je a co se u vás pořád opakuje." />
              </label>
              {/* past na roboty – člověk pole nevidí */}
              <input name="web" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              <div className="aq-foot">
                <button type="submit" className="aq-send" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Odesílám…' : 'Odeslat'} <span aria-hidden="true">→</span>
                </button>
                <p className="aq-gdpr">Údaje použiji jen k odpovědi na vaši zprávu.</p>
              </div>
              {status === 'error' && (
                <p className="aq-error" role="alert">
                  {error}
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
