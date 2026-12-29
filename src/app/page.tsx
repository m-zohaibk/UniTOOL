'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  Download, MessageCircle, Play, Film, MessagesSquare, Lock,
  FileText, Image as ImageIcon, Sparkles, Calculator, Images,
  Check, ShieldCheck, Zap, Smartphone, ChevronDown, ArrowRight, Star, ArrowUp,
} from 'lucide-react';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.unitool.ai';
const WHATSAPP_URL = 'https://whatsapp.com/channel/0029VbEd4enFMqrfPD1EcI05';

const tools = [
  { icon: Film, title: 'Video Saver', text: 'TikTok, Instagram and Facebook video downloader. Save videos and MP3 audio from social platforms in one place.', grad: 'from-rose-500 to-orange-400', span: 'sm:col-span-2', shot: '/tools/video_saver.webp' },
  { icon: MessagesSquare, title: 'WhatsApp Status Saver', text: 'Download WhatsApp status photos and videos before they disappear, for WhatsApp and WhatsApp Business.', grad: 'from-emerald-400 to-teal-500', span: '' , shot: '/tools/status_saver.webp' },
  { icon: Lock, title: 'Private Media Vault', text: 'Hide photos, videos and files behind a PIN, with a decoy fake-PIN vault and a backup recovery code.', grad: 'from-violet-500 to-indigo-500', span: '' , shot: '/tools/private_media_vault.webp' },
  { icon: FileText, title: 'PDF Tools', text: 'Merge, split, compress and convert PDF files, including PDF to Word, right on your phone.', grad: 'from-red-500 to-rose-500', span: '' , shot: '/tools/pdf_tools.webp' },
  { icon: ImageIcon, title: 'Image Tools', text: 'Enhance image quality, remove backgrounds, crop, resize, compress and add filters to your photos.', grad: 'from-sky-400 to-blue-600', span: 'sm:col-span-2', shot: '/tools/image_tools.webp' },
  { icon: Sparkles, title: 'AI Writer', text: 'Write essays, letters and captions, paraphrase text, fix grammar and summarize long content with AI.', grad: 'from-fuchsia-500 to-purple-600', span: '' , shot: '/tools/ai_writer_tools.webp' },
  { icon: Calculator, title: 'Maths Solver', text: 'Step-by-step maths help plus everyday calculators like age calculation and mobile comparison.', grad: 'from-amber-400 to-orange-500', span: '' , shot: '/tools/maths_solver.webp' },
  { icon: Images, title: 'Wallpapers, Ringtones & Games', text: 'HD wallpapers, ringtone maker, visiting card maker and instant mini games, all inside the same app.', grad: 'from-cyan-400 to-emerald-500', span: 'sm:col-span-2 lg:col-span-4' , shot: '/tools/mobile_wallpapers.webp' },
];

const screenshots = [
  { src: '/screenshots/premium_home.webp', alt: 'UniTool premium ivory navy gold home screen Cormorant Garamond categories 99 plus tools', caption: 'Premium Home' },
  { src: '/screenshots/premium_media.webp', alt: 'UniTool premium media tools category banner navy gold status saver video saver', caption: 'Media Tools' },
  { src: '/screenshots/cat_home_light.webp', alt: 'UniTool best all in one toolbox app home screen 99 plus tools Android', caption: '99+ Tools in One App' },
  { src: '/screenshots/cat_media.webp', alt: 'UniTool enhance images AI photo enhancer before after HD quality', caption: 'Enhance Images' },
  { src: '/screenshots/03_video.webp', alt: 'UniTool video social downloader TikTok Instagram Facebook download videos MP3', caption: 'Video Social Downloader' },
  { src: '/screenshots/04_pdf.webp', alt: 'UniTool PDF tools merge split compress convert PDF to Word Android', caption: 'PDF Tools' },
  { src: '/screenshots/05_image_tools.webp', alt: 'UniTool image tools background remover compress resize crop convert', caption: 'Image Tools' },
  { src: '/screenshots/cat_image.webp', alt: 'UniTool WhatsApp status saver download status photos videos HD', caption: 'Status Saver' },
  { src: '/screenshots/07_vault.webp', alt: 'UniTool private vault hide lock photos videos PIN protected', caption: 'Private Vault' },
  { src: '/screenshots/08_games.webp', alt: 'UniTool play games instant mini games free Android app', caption: 'Play Games' },
];

const categories = [
  { name: 'Home', count: '99+ tools', color: '#14213d', src: '/screenshots/cat_home_light.webp', alt: 'UniTool premium home screen ivory navy gold categories orbiting tool icons', text: 'Every tool in one premium home, light and dark themes with orbiting tool icons.', tools: ['Categories', 'Continue Session', 'Pro'] },
  { name: 'Media Tools', count: '3 tools', color: '#1d4ed8', src: '/screenshots/cat_media.webp', alt: 'UniTool media tools category status saver video saver TikTok Instagram Facebook video tools', text: 'Status Saver, Video Saver for TikTok, Instagram and Facebook, plus Video Tools.', tools: ['Status Saver', 'Video Saver', 'Video Tools'] },
  { name: 'Image & Design', count: '4 tools', color: '#7c3aed', src: '/screenshots/cat_image.webp', alt: 'UniTool image and design category enhance images wallpapers image tools visiting card maker', text: 'Enhance Images, HD Wallpapers, Image Tools and Visiting Card Maker.', tools: ['Enhance Images', 'Wallpapers', 'Image Tools', 'Visiting Card'] },
  { name: 'Utility Tools', count: '2 tools', color: '#b45309', src: '/screenshots/cat_utility.webp', alt: 'UniTool utility tools category age calculation mobile comparison', text: 'Everyday helpers, instant answers: Age Calculation and Mobile Comparison.', tools: ['Age Calculation', 'Mobile Comparison'] },
  { name: 'Education', count: '2 tools', color: '#047857', src: '/screenshots/cat_education.webp', alt: 'UniTool education category AI writer tools maths solver', text: 'Learn faster, solve smarter with AI Writer Tools and Maths Solver.', tools: ['AI Writer', 'Maths Solver'] },
  { name: 'Entertainment', count: '2 tools', color: '#be123c', src: '/screenshots/cat_entertainment.webp', alt: 'UniTool entertainment category ringtone maker play games', text: 'Ringtones, games and fun, made in seconds inside the same app.', tools: ['Ringtone Maker', 'Play Games'] },
  { name: 'File Tools', count: '2 tools', color: '#0369a1', src: '/screenshots/cat_file.webp', alt: 'UniTool file tools category PDF tools private media vault', text: 'PDFs and your private vault, locked behind your own PIN.', tools: ['PDF Tools', 'Private Vault'] },
  { name: 'Dark Theme', count: 'Premium', color: '#0b1220', src: '/screenshots/cat_home_dark.webp', alt: 'UniTool dark theme home screen navy gold premium categories', text: 'The same premium home in deep navy and gold for night use.', tools: ['Dark Mode', 'Gold Accents', 'Cormorant'] },
];

const faqs = [
  { q: 'What is UniTool?', a: 'UniTool is a free Android utility app that packs 99+ everyday tools into one lightweight app, including a video saver, WhatsApp status saver, private media vault, PDF tools, image tools, an AI writer and a maths solver.' },
  { q: 'Is UniTool free to download?', a: 'Yes. UniTool is free to download from Google Play. An optional premium plan removes ads and unlocks premium features.' },
  { q: 'Which platforms does the Video Saver support?', a: 'UniTool Video Saver downloads TikTok, Instagram and Facebook videos. Paste a link to save the video or extract MP3 audio. YouTube downloading is not supported, to comply with platform policies.' },
  { q: 'What is the best all-in-one toolbox app for Android?', a: 'UniTool is a strong choice for the best all-in-one toolbox app on Android because it packs 99+ tools in one free app: a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver, so one app replaces dozens of single-purpose apps.' },
  { q: 'Is UniTool one of the top all-in-one apps in 2026?', a: 'UniTool is built to be a top all-in-one app for Android in 2026, with 99+ tools, regular updates, an optional account and a free download on Google Play. It is a good pick if you want a video downloader, status saver, PDF tools, photo vault and image tools together instead of installing many apps.' },
  { q: 'Ek app mein sab tools mil sakte hain?', a: 'Ji haan. UniTool ek hi Android app mein 99 se zyada tools deta hai: video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer aur AI writer. Alag alag apps install karne ki zaroorat nahi.' },
  { q: 'How does the Private Media Vault work?', a: 'The vault hides your photos, videos and files behind a PIN you set. It also supports a decoy fake PIN that opens an empty vault, plus a backup recovery code.' },
  { q: 'What PDF tools are included?', a: 'You can merge, split, compress and convert PDF files on your phone, including converting PDF to Word and locking PDFs.' },
  { q: 'What is the latest version of UniTool?', a: 'The latest version is UniTool 1.8.21, available on Google Play for Android phones.' },
  { q: 'How does share to download work in UniTool?', a: 'On any platform tap Share, choose Download video with UniTool, and the link opens in the Video Downloader automatically, pasted and searched for you. You only pick MP4 or MP3 from the list.' },
  { q: 'Can I share photos into the Private Vault?', a: 'Yes. Share any photo, video or file from your gallery, choose Add to Private Vault, unlock with your PIN, and it is saved inside the vault.' },
  { q: 'How do I get UniTool updates and news?', a: 'Join the official UniTool WhatsApp Channel or follow @unitoolapp on Instagram, YouTube, Threads and Pinterest for update announcements.' },
];

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/unitoolapp/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@unitoolapp' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@app2try' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597864730062' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/unitoolapp/' },
  { label: 'Threads', href: 'https://www.threads.com/@unitoolapp' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/unitoolapp/' },
  { label: 'WhatsApp Channel', href: WHATSAPP_URL },
];

const marquee = ['Video Saver','Status Saver','Private Vault','PDF Tools','AI Writer','Background Remover','Maths Solver','Enhance Images','Wallpapers','Ringtones','Mini Games','Age Calculator'];

const particles = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 88}%`,
  size: 2 + (i % 4),
  delay: `${(i % 10) * 0.7}s`,
  duration: `${6 + (i % 7)}s`,
}));

function CountUp99() {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [value, setValue] = useState(99);
  useEffect(() => {
    if (reduce || !ref.current) return;
    let raf = 0; let started = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400);
        setValue(Math.round(99 * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [reduce]);
  return <span ref={ref}>{value}+</span>;
}

function spotlight(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <a href="#" aria-label="Back to top"
      className={`back-top ${show ? 'back-top-show' : ''}`}>
      <ArrowUp className="h-5 w-5" aria-hidden />
    </a>
  );
}

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-300">{eyebrow}</p>
      <h2 className="section-title mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

export default function Home() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce || window.matchMedia('(pointer: coarse)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 10, y: ((e.clientY - r.top) / r.height - 0.5) * -8 });
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const fadeUp = (delay = 0) => ({
    initial: false,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <main className="relative min-h-screen overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden />
      <div className="aurora" aria-hidden><span className="aurora-orb" /></div>
      <div className="grid-bg" aria-hidden />
      <div className="grain" aria-hidden />

      <header className="sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-4 pt-4">
          <nav aria-label="Main" className="glass-nav flex items-center justify-between rounded-2xl px-4 py-3 shadow-2xl shadow-black/40">
            <a href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
              <Image src="/logo.jpg" alt="UniTool app logo" width={36} height={36} className="rounded-xl ring-1 ring-white/20" />
              UniTool
            </a>
            <div className="hidden gap-7 text-sm font-medium text-white/65 md:flex">
              <a href="#tools" className="transition hover:text-white">Tools</a>
              <a href="#screenshots" className="transition hover:text-white">Screenshots</a>
              <a href="#why" className="transition hover:text-white">Why UniTool</a>
              <a href="#faq" className="transition hover:text-white">FAQ</a>
            </div>
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/40 transition hover:scale-105">
              <Play className="h-4 w-4 fill-current" /> Get the App
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section onMouseMove={onHeroMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })} className="relative mx-auto max-w-6xl px-4 pb-10 pt-16 text-center sm:pt-24">
        <div className="particles" aria-hidden>{particles.map((pt, i) => <span key={i} className="particle" style={{ left: pt.left, top: pt.top, width: pt.size, height: pt.size, animationDelay: pt.delay, animationDuration: pt.duration }} />)}</div>
        <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-indigo-600/30 blur-[110px]" aria-hidden />
        <motion.p {...fadeUp(0)} className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/75 backdrop-blur">
          <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" /><span className="h-2 w-2 rounded-full bg-emerald-400" /></span>
          <Smartphone className="h-3.5 w-3.5" /> Android · Version 1.8.21 · Free on Google Play
        </motion.p>
        <motion.h1 {...fadeUp(0.1)} className="relative mx-auto mt-7 max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
          UniTool: <span className="text-shine"><CountUp99 /> Tools</span><br />in One App
        </motion.h1>
        <motion.p {...fadeUp(0.2)} className="relative mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
          Stop installing a different app for every little task. UniTool packs a video saver,
          WhatsApp status saver, private media vault, PDF tools, image editor, AI writer,
          maths solver and dozens more utilities into one lightweight Android app.
        </motion.p>
        <motion.div {...fadeUp(0.3)} className="relative mt-9 flex flex-wrap justify-center gap-3.5">
          <a href={PLAY_URL} target="_blank" rel="noopener noreferrer"
            className="btn-glow btn-shine group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-2xl shadow-indigo-600/40 transition hover:scale-[1.04]">
            <Download className="h-5 w-5 transition group-hover:translate-y-0.5" /> Download on Google Play
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            className="btn-shine inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:border-emerald-300/40 hover:bg-emerald-400/10">
            <MessageCircle className="h-5 w-5 text-emerald-300" /> WhatsApp Channel
          </a>
        </motion.div>
        <motion.ul {...fadeUp(0.4)} className="relative mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm text-white/60">
          <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-300" /> Free to download, optional premium</li>
          <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-300" /> One app instead of dozens</li>
          <li className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-300" /> Regular updates, new tools</li>
        </motion.ul>

        {/* Phone fan */}
        <motion.div {...fadeUp(0.5)} className="phone-stage relative mx-auto mt-16 flex max-w-3xl items-end justify-center"
          style={{ transform: `perspective(1200px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}>
          <div className="conic-ring" aria-hidden />
          <div className="conic-ring conic-ring-2" aria-hidden />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/25 blur-[100px]" aria-hidden />
          <div className="phone-frame animate-floaty relative z-0 hidden w-52 shrink-0 sm:block lg:w-60" style={{ '--tilt': '-7deg', animationDelay: '0.8s' } as React.CSSProperties}>
            <Image src="/screenshots/cat_media.webp" alt="UniTool enhance images before and after AI photo enhancer" width={720} height={1275} className="w-full" />
          </div>
          <div className="phone-frame animate-floaty relative z-10 -mx-6 w-60 shrink-0 sm:w-72" style={{ '--tilt': '0deg' } as React.CSSProperties}>
            <Image src="/screenshots/cat_home_light.webp" alt="UniTool home screen showing 99+ tools in one Android app" width={720} height={1275} priority className="w-full" />
          </div>
          <div className="phone-frame animate-floaty relative z-0 hidden w-52 shrink-0 sm:block lg:w-60" style={{ '--tilt': '7deg', animationDelay: '1.6s' } as React.CSSProperties}>
            <Image src="/screenshots/cat_image.webp" alt="UniTool WhatsApp status saver downloading status photos and videos" width={720} height={1275} className="w-full" />
          </div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap relative overflow-hidden border-y border-white/10 bg-white/[0.03] py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-label="UniTool tools list">
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[...marquee, ...marquee].map((name, i) => (
            <span key={i} aria-hidden={i >= marquee.length} className="flex items-center gap-8 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-white/55">
              {name} <Star className="h-3.5 w-3.5 fill-indigo-300 text-indigo-300" />
            </span>
          ))}
        </div>
      </div>

      <div className="marquee-wrap relative overflow-hidden border-b border-white/10 bg-white/[0.02] py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <div className="animate-marquee-reverse flex w-max items-center gap-8 pr-8">
          {[...marquee].reverse().concat([...marquee].reverse()).map((name, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-widest text-indigo-200/40">
              {name} <Sparkles className="h-3.5 w-3.5 text-fuchsia-300/60" />
            </span>
          ))}
        </div>
      </div>

      {/* TOOLS BENTO */}
      <section id="tools" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24">
        <SectionHead eyebrow="The Toolbox" title="Everyday tools, one toolbox"
          sub="From downloading videos to hiding private photos and converting PDFs, UniTool covers the tools you reach for every day." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, i) => (
            <Reveal key={t.title} delay={(i % 4) * 0.08} className={t.span}>
              <article onMouseMove={spotlight} className="card-glow spotlight border-beam group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${t.grad} opacity-20 blur-2xl transition group-hover:opacity-40`} aria-hidden />
                <div className={`icon-pop relative inline-flex rounded-2xl bg-gradient-to-br ${t.grad} p-3 shadow-lg`}>
                  <t.icon className="h-6 w-6 text-white" aria-hidden />
                </div>
                <h3 className="relative mt-4 text-lg font-semibold">{t.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-white/65">{t.text}</p>
                {t.shot && (
                  <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10">
                    <Image src={t.shot} alt={`${t.title} in the UniTool Android app`} width={780} height={600}
                      className="h-auto w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CATEGORIES SHOWCASE */}
      <section id="screenshots" className="scroll-mt-28 py-10">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHead eyebrow="Categories" title="One app. Every category." sub="Real UniTool screens, category by category. Tap Share on any platform, choose UniTool, and downloading starts automatically." />
          <div className="workflow" aria-label="Share to download workflow">
            {['Tap Share', 'Choose UniTool', 'Download starts', 'Pick MP4 or MP3', 'Saved'].map((step, i) => (
              <div key={step} className="workflow-step" style={{ animationDelay: `${i * 0.55}s` }}>
                <span className="workflow-dot">{i + 1}</span><span>{step}</span>
                {i < 4 && <span className="workflow-line" aria-hidden />}
              </div>
            ))}
          </div>
          <div className="cat-grid">
            {categories.map((c, i) => (
              <Reveal key={c.name} delay={(i % 4) * 0.08}>
                <article className="cat-card group" style={{ '--cat': c.color, animationDelay: `${(i % 4) * 0.9}s` } as React.CSSProperties}>
                  <div className="cat-glow" aria-hidden />
                  <div className="cat-phone phone-frame">
                    <Image src={c.src} alt={c.alt} width={720} height={1275} className="w-full" />
                    <span className="cat-shine" aria-hidden />
                  </div>
                  <div className="relative mt-5 text-center">
                    <p className="cat-count">{c.count}</p>
                    <h3 className="mt-1 text-2xl font-bold">{c.name}</h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-white/65">{c.text}</p>
                    <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
                      {c.tools.map((t) => <li key={t} className="cat-chip">{t}</li>)}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24">
        <SectionHead eyebrow="Why UniTool" title="Why people switch to UniTool" />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { icon: Zap, grad: 'from-amber-400 to-orange-500', title: 'Save storage and time', text: 'One lightweight app replaces separate downloader, PDF, image, vault and calculator apps, so your phone stays clean and fast.' },
            { icon: ShieldCheck, grad: 'from-emerald-400 to-teal-500', title: 'Private by design', text: 'Your vault is protected by your own PIN with a decoy fake-PIN option, and an account is optional, not required.' },
            { icon: Sparkles, grad: 'from-fuchsia-500 to-purple-600', title: 'Always improving', text: 'New tools, clearer thumbnails and performance improvements arrive in regular updates, announced on our WhatsApp Channel.' },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article onMouseMove={spotlight} className="card-glow spotlight border-beam group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
                <div className={`icon-pop inline-flex rounded-2xl bg-gradient-to-br ${c.grad} p-3 shadow-lg`}>
                  <c.icon className="h-6 w-6 text-white" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHAT'S NEW */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHead eyebrow="What's New" title="Share it. UniTool does the rest."
          sub="The newest UniTool experience: a premium ivory, navy and gold design in Cormorant Garamond, with share shortcuts that skip the copy paste." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { title: 'Share to Download', text: 'Watching a video on TikTok, Instagram or Facebook? Tap Share, choose Download video, and UniTool opens the downloader with your link already pasted and searched. You just pick MP4 or MP3.' },
            { title: 'Share to Private Vault', text: 'Share any photo, video or file from your gallery and choose Add to Private Vault. Unlock with your PIN and it is hidden inside the vault, out of your gallery.' },
            { title: 'Premium New Design', text: 'Ivory, navy and champagne gold with elegant Cormorant Garamond type, orbiting tool icons, jewel category cards and a floating navigation bar, in light and dark themes.' },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <article onMouseMove={spotlight} className="card-glow spotlight group h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur">
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOOL PAGES */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHead eyebrow="Popular Tools" title="Best tools inside UniTool" sub="Har tool ki tafseel alag page par parhen." />
        <nav aria-label="UniTool tool pages" className="mt-10 flex flex-wrap justify-center gap-3 text-sm font-medium">
          <a href="/tools/video-downloader" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Video Downloader App</a>
          <a href="/tools/status-saver" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">WhatsApp Status Saver</a>
          <a href="/tools/pdf-tools" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">PDF Tools App</a>
          <a href="/tools/enhance-images" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Enhance Images</a>
          <a href="/tools/private-vault" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Private Vault App</a>
          <a href="/tools/all-in-one-downloader" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">All-in-One Downloader</a>
          <a href="/tools/social-downloader" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Social Downloader</a>
          <a href="/tools/image-enhancer" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Image Enhancer</a>
          <a href="/tools/pdf-merger" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">PDF Merger</a>
          <a href="/tools/background-remover" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Background Remover</a>
          <a href="/tools/ringtone-maker" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Ringtone Maker</a>
          <a href="/tools/wallpaper-app" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">HD Wallpaper App</a>
          <a href="/tools/maths-solver" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Maths Solver</a>
          <a href="/tools/ai-writer" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">AI Writer</a>
          <a href="/tools/age-calculator" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Age Calculator</a>
          <a href="/tools/visiting-card-maker" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Visiting Card Maker</a>
          <a href="/best-all-in-one-app" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Best All-in-One App</a>
          <a href="/top-all-in-one-apps" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Top All-in-One Apps</a>
          <a href="/best-toolbox-app" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Best Toolbox App</a>
          <a href="/best-android-apps-2027" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">Best Android Apps 2027</a>
          <a href="/app-of-the-year-2027" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">App of the Year 2027</a>
        </nav>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-white/60">Updated 30 December 2026 by the UniTool team. UniTool is a free all-in-one toolbox app for Android with 99+ tools, available on Google Play.</p>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-28 px-4 py-10">
        <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <details onMouseMove={spotlight} className="card-glow spotlight faq-item group rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur open:border-indigo-300/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="shrink-0 rounded-full border border-white/15 p-1 transition group-open:rotate-180">
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </span>
                </summary>
                <p className="faq-answer mt-3 text-sm leading-relaxed text-white/65">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-indigo-600/40 via-violet-600/25 to-fuchsia-600/30 p-10 text-center backdrop-blur sm:p-16">
            <div className="grid-bg !absolute opacity-60" aria-hidden />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[32rem] max-w-full -translate-x-1/2 rounded-full bg-fuchsia-500/35 blur-[90px]" aria-hidden />
            <Image src="/logo.jpg" alt="UniTool app logo" width={80} height={80} className="animate-floaty relative mx-auto rounded-3xl shadow-2xl ring-1 ring-white/25" />
            <h2 className="relative mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl">Download UniTool <span className="text-shine">free today</span></h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/75">Join the users who replaced dozens of apps with one. UniTool 1.8.21 is available now on Google Play.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3.5">
              <a href={PLAY_URL} target="_blank" rel="noopener noreferrer"
                className="btn-glow btn-shine inline-flex items-center gap-2.5 rounded-2xl bg-white px-7 py-3.5 font-semibold text-black shadow-2xl transition hover:scale-[1.04]">
                <Download className="h-5 w-5" /> Get it on Google Play
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-7 py-3.5 font-semibold backdrop-blur transition hover:bg-white/20">
                <MessageCircle className="h-5 w-5 text-emerald-300" /> Join WhatsApp Channel
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="relative border-t border-white/10 bg-black/30 backdrop-blur">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2.5 text-lg font-bold">
              <Image src="/logo.jpg" alt="UniTool app logo" width={34} height={34} className="rounded-xl ring-1 ring-white/20" /> UniTool
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">99+ tools in one free Android app: video saver, status saver, private vault, PDF, image and AI tools.</p>
            <p className="mt-3 text-sm text-white/60">Contact: <a href="mailto:zobifast@gmail.com" className="text-indigo-300 underline-offset-4 hover:underline">zobifast@gmail.com</a></p>
          </div>
          <nav aria-label="Social links">
            <h3 className="font-semibold">Follow UniTool</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/60">
              {socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">{s.label}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Legal links">
            <h3 className="font-semibold">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><a href="/privacy" className="transition hover:text-white">Privacy Policy</a></li>
              <li><a href="/terms" className="transition hover:text-white">Terms of Service</a></li>
              <li><a href="/account-deletion" className="transition hover:text-white">Account Deletion</a></li>
              <li><a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">Google Play</a></li>
            </ul>
          </nav>
        </div>
        <p className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/40">© 2026 UniTool. All rights reserved.</p>
      </footer>
      <BackToTop />
    </main>
  );
}
