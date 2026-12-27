'use client';
import { useEffect, useRef, useState } from 'react';
import { TELEGRAM, WHATSAPP_USER, WHATSAPP_LINK } from './config';

const T = {
  ar: { dir: 'rtl', label: 'العربية', nav: ['الرئيسية', 'عني', 'مجالاتي', 'تواصل'], badge: 'المطوّر من مصر 🇪🇬', head: 'كود هادي، وشغف عميق', intro: 'أنا المرشدي، بطوّر بوتات واتساب وتليجرام بـ Node.js، وبحب الأنمي. لسه بتعلم وبكمل خطوة خطوة.', start: 'اعرف أكتر', talk: 'كلمني', stats: ['بوتات', 'سنة', 'لغات للموقع'], work: 'مجالاتي', cards: [['بوتات واتساب', 'أوامر وردود تلقائية بـ Node.js.'], ['بوتات تليجرام', 'بوتات بسيطة ومنظمة تخدم فكرتك.']], copied: 'اتنسخ يوزر واتساب' },
  en: { dir: 'ltr', label: 'English', nav: ['Home', 'About', 'Skills', 'Contact'], badge: 'Developer from Egypt 🇪🇬', head: 'Calm code, deep passion', intro: 'I’m El Morshdy. I build WhatsApp and Telegram bots with Node.js and I love anime. Still learning, one step at a time.', start: 'Learn more', talk: 'Contact me', stats: ['Bots', 'Years old', 'Site languages'], work: 'What I do', cards: [['WhatsApp bots', 'Commands and auto replies with Node.js.'], ['Telegram bots', 'Simple, tidy bots for your idea.']], copied: 'WhatsApp username copied' },
  fr: { dir: 'ltr', label: 'Français', nav: ['Accueil', 'À propos', 'Compétences', 'Contact'], badge: 'Développeur en Égypte 🇪🇬', head: 'Un code calme, une passion profonde', intro: 'Je suis El Morshdy. Je crée des bots WhatsApp et Telegram avec Node.js et j’adore les animés.', start: 'En savoir plus', talk: 'Me contacter', stats: ['Bots', 'Ans', 'Langues'], work: 'Ce que je fais', cards: [['Bots WhatsApp', 'Commandes et réponses automatiques.'], ['Bots Telegram', 'Des bots simples et soignés.']], copied: 'Nom d’utilisateur copié' },
  es: { dir: 'ltr', label: 'Español', nav: ['Inicio', 'Sobre mí', 'Habilidades', 'Contacto'], badge: 'Desarrollador de Egipto 🇪🇬', head: 'Código sereno, pasión profunda', intro: 'Soy El Morshdy. Creo bots de WhatsApp y Telegram con Node.js y me encanta el anime.', start: 'Saber más', talk: 'Contáctame', stats: ['Bots', 'Años', 'Idiomas'], work: 'Lo que hago', cards: [['Bots de WhatsApp', 'Comandos y respuestas automáticas.'], ['Bots de Telegram', 'Bots sencillos y ordenados.']], copied: 'Usuario copiado' },
};
const IDS = ['home', 'about', 'work', 'contact'];

const Check = () => (
  <svg className="check" viewBox="0 0 24 24" role="img" aria-label="✓">
    <circle cx="12" cy="12" r="11" fill="#1d9bf0" />
    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const [lang, setLang] = useState('en');
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState('');
  const audio = useRef(null);
  const t = T[lang];

  // يفتكر اختيار الزائر
  useEffect(() => {
    try {
      const l = localStorage.getItem('lang');
      if (T[l]) setLang(l);
      setLight(localStorage.getItem('light') === '1');
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = T[lang].dir;
  }, [lang]);

  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && e.target.classList.add('seen')), { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function tap() {
    try {
      const c = (audio.current ||= new (window.AudioContext || window.webkitAudioContext)());
      c.resume();
      const o = c.createOscillator(), g = c.createGain(), s = c.currentTime;
      o.frequency.setValueAtTime(520, s);
      o.frequency.exponentialRampToValueAtTime(1040, s + 0.12);
      g.gain.setValueAtTime(0.04, s);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.18);
      o.connect(g).connect(c.destination);
      o.start(s); o.stop(s + 0.2);
    } catch {}
  }
  const go = (id) => { tap(); setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  async function whatsapp() {
    tap();
    if (WHATSAPP_LINK) return window.open(WHATSAPP_LINK, '_blank', 'noopener');
    try { await navigator.clipboard.writeText(WHATSAPP_USER); setToast(t.copied); }
    catch { setToast('@' + WHATSAPP_USER); }
    setTimeout(() => setToast(''), 3000);
  }

  return (
    <main className={light ? 'light' : ''}>
      <nav>
        <b dir="ltr">ELMORSHD</b>
        <select aria-label="Language" value={lang} onChange={(e) => { tap(); setLang(e.target.value); try { localStorage.setItem('lang', e.target.value); } catch {} }}>
          {Object.entries(T).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
        <button aria-label="Theme" onClick={() => { tap(); setLight(!light); try { localStorage.setItem('light', light ? '0' : '1'); } catch {} }}>{light ? '🌙' : '☀️'}</button>
        <button aria-label="Menu" aria-expanded={open} onClick={() => { tap(); setOpen(!open); }}>{open ? '✕' : '☰'}</button>
        {open && <div className="menu">{IDS.map((id, i) => <button key={id} onClick={() => go(id)}>{t.nav[i]}</button>)}</div>}
      </nav>

      <header id="home">
        <span className="badge">{t.badge}</span>
        <h1 dir="ltr">ELMORSHD <Check /></h1>
        <h2>{t.head}</h2>
        <p>{t.intro}</p>
        <div className="row">
          <button className="btn solid" onClick={() => go('about')}>{t.start}</button>
          <button className="btn" onClick={() => go('contact')}>{t.talk}</button>
        </div>
      </header>

      <section id="about" className="reveal card profile">
        <img src="/img/a2.webp" alt="ELMORSHD" />
        <div><h3>{lang === 'ar' ? 'المرشدي' : 'El Morshdy'} <Check /> 🎧</h3><p>{t.badge}</p>
          <a className="btn" href={`https://t.me/${TELEGRAM}`} target="_blank" rel="noopener" onClick={tap}>✈ {t.talk}</a></div>
      </section>

      <div className="reveal stats">
        {['2', '18', '4'].map((n, i) => <div key={i} className="card"><strong>{n}</strong><span>{t.stats[i]}</span></div>)}
      </div>

      <section id="work" className="reveal">
        <h2>{t.work}</h2>
        {t.cards.map(([a, b]) => <div key={a} className="card"><h3>{a}</h3><p>{b}</p></div>)}
      </section>

      <footer id="contact" className="reveal card">
        <h2 dir="ltr">ELMORSHD</h2>
        <span className="gold"><Check /> {t.badge}</span>
        <div className="links">{IDS.map((id, i) => <button key={id} onClick={() => go(id)}>{t.nav[i]}</button>)}</div>
        <a className="btn line" href={`https://t.me/${TELEGRAM}`} target="_blank" rel="noopener" onClick={tap}><span>✈ Telegram</span><Check /></a>
        <button className="btn line" onClick={whatsapp}><span>✆ WhatsApp</span><Check /></button>
        <small>© 2026</small>
      </footer>
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
