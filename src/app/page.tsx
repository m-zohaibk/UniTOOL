import Image from 'next/image';
import {
  Download, MessageCircle, Play, Film, MessagesSquare, Lock,
  FileText, Image as ImageIcon, Sparkles, Calculator, Images,
  Check, ShieldCheck, Zap, Smartphone, ChevronDown,
} from 'lucide-react';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.unitool.ai';
const WHATSAPP_URL = 'https://whatsapp.com/channel/0029VbEd4enFMqrfPD1EcI05';

const tools = [
  { icon: Film, title: 'Video Saver', text: 'TikTok, YouTube, Instagram, Facebook all-in-one video downloader. Save videos and MP3 audio from social platforms in one place.' },
  { icon: MessagesSquare, title: 'WhatsApp Status Saver', text: 'Download WhatsApp status photos and videos before they disappear, for WhatsApp and WhatsApp Business.' },
  { icon: Lock, title: 'Private Media Vault', text: 'Hide photos, videos and files behind a PIN, with a decoy fake-PIN vault and a backup recovery code.' },
  { icon: FileText, title: 'PDF Tools', text: 'Merge, split, compress and convert PDF files, including PDF to Word, right on your phone.' },
  { icon: ImageIcon, title: 'Image Tools', text: 'Enhance image quality, remove backgrounds, crop, resize, compress and add filters to your photos.' },
  { icon: Sparkles, title: 'AI Writer', text: 'Write essays, letters and captions, paraphrase text, fix grammar and summarize long content with AI.' },
  { icon: Calculator, title: 'Maths Solver', text: 'Step-by-step maths help plus everyday calculators like age calculation and mobile comparison.' },
  { icon: Images, title: 'Wallpapers, Ringtones & Games', text: 'HD wallpapers, ringtone maker, visiting card maker and instant mini games, all inside the same app.' },
];

const screenshots = [
  { src: '/screenshots/01_home.webp', alt: 'UniTool home screen showing 99+ tools in one Android app', caption: '99+ Tools in One App' },
  { src: '/screenshots/02_media.webp', alt: 'UniTool media tools including video saver and status saver', caption: 'Media Tools' },
  { src: '/screenshots/03_image.webp', alt: 'UniTool image tools with enhance image and background remover', caption: 'Image Tools' },
  { src: '/screenshots/04_utility.webp', alt: 'UniTool utility tools including PDF tools and private vault', caption: 'Utility Tools' },
  { src: '/screenshots/05_education.webp', alt: 'UniTool education tools including AI writer and maths solver', caption: 'Education Tools' },
  { src: '/screenshots/06_entertainment.webp', alt: 'UniTool entertainment tools with wallpapers ringtones and mini games', caption: 'Entertainment' },
  { src: '/screenshots/07_status.webp', alt: 'UniTool WhatsApp status saver downloading status photos and videos', caption: 'Status Saver' },
];

const faqs = [
  { q: 'What is UniTool?', a: 'UniTool is a free Android utility app that packs 99+ everyday tools into one lightweight app, including a video saver, WhatsApp status saver, private media vault, PDF tools, image tools, an AI writer and a maths solver.' },
  { q: 'Is UniTool free to download?', a: 'Yes. UniTool is free to download from Google Play. An optional premium plan removes ads and unlocks premium features.' },
  { q: 'Which platforms does the Video Saver support?', a: 'UniTool Video Saver is a TikTok, YouTube, Instagram, Facebook all-in-one video downloader. Paste a link to save the video or extract MP3 audio.' },
  { q: 'How does the Private Media Vault work?', a: 'The vault hides your photos, videos and files behind a PIN you set. It also supports a decoy fake PIN that opens an empty vault, plus a backup recovery code.' },
  { q: 'What PDF tools are included?', a: 'You can merge, split, compress and convert PDF files on your phone, including converting PDF to Word and locking PDFs.' },
  { q: 'What is the latest version of UniTool?', a: 'The latest version is UniTool 1.8.20, available on Google Play for Android phones.' },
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

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <header className="sticky top-0 z-50 glass-nav">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Main">
          <a href="/" className="flex items-center gap-2 font-bold text-lg">
            <Image src="/logo.jpg" alt="UniTool app logo" width={36} height={36} className="rounded-lg" />
            UniTool
          </a>
          <div className="hidden gap-6 text-sm text-muted-foreground sm:flex">
            <a href="#tools" className="hover:text-foreground">Tools</a>
            <a href="#screenshots" className="hover:text-foreground">Screenshots</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </div>
          <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
            <Play className="h-4 w-4" /> Get the App
          </a>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 md:grid-cols-2">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs text-muted-foreground">
            <Smartphone className="h-3.5 w-3.5" /> Android · Version 1.8.20 · Free on Google Play
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">UniTool: 99+ Tools in One App</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Stop installing a different app for every little task. UniTool packs a video saver,
            WhatsApp status saver, private media vault, PDF tools, image editor, AI writer,
            maths solver and dozens more utilities into one lightweight Android app.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white">
              <Download className="h-5 w-5" /> Download on Google Play
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold">
              <MessageCircle className="h-5 w-5" /> WhatsApp Channel
            </a>
          </div>
          <ul className="mt-7 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><Check className="h-4 w-4 text-primary" /> Free to download, optional premium</li>
            <li className="flex gap-2"><Check className="h-4 w-4 text-primary" /> One app instead of dozens of single-purpose apps</li>
            <li className="flex gap-2"><Check className="h-4 w-4 text-primary" /> Regular updates with new tools and improvements</li>
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[300px]">
          <Image src="/screenshots/01_home.webp" alt="UniTool home screen showing 99+ tools in one Android app" width={720} height={1280} priority className="rounded-[2rem] border border-white/10 shadow-2xl" />
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold">Everyday tools, one toolbox</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">From downloading videos to hiding private photos and converting PDFs, UniTool covers the tools you reach for every day.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t) => (
            <article key={t.title} className="glass-card rounded-2xl p-5">
              <t.icon className="h-8 w-8 text-primary" aria-hidden />
              <h3 className="mt-3 font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="screenshots" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold">See UniTool in action</h2>
        <p className="mt-3 text-muted-foreground">Latest screenshots from UniTool 1.8.20 on Google Play.</p>
        <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4">
          {screenshots.map((s) => (
            <figure key={s.src} className="w-52 shrink-0 snap-start">
              <Image src={s.src} alt={s.alt} width={720} height={1280} className="rounded-2xl border border-white/10" />
              <figcaption className="mt-2 text-center text-sm text-muted-foreground">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-bold">Why people switch to UniTool</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="glass-card rounded-2xl p-6">
            <Zap className="h-8 w-8 text-primary" aria-hidden />
            <h3 className="mt-3 font-semibold">Save storage and time</h3>
            <p className="mt-2 text-sm text-muted-foreground">One lightweight app replaces separate downloader, PDF, image, vault and calculator apps, so your phone stays clean and fast.</p>
          </article>
          <article className="glass-card rounded-2xl p-6">
            <ShieldCheck className="h-8 w-8 text-primary" aria-hidden />
            <h3 className="mt-3 font-semibold">Private by design</h3>
            <p className="mt-2 text-sm text-muted-foreground">Your vault is protected by your own PIN with a decoy fake-PIN option, and an account is optional, not required.</p>
          </article>
          <article className="glass-card rounded-2xl p-6">
            <Sparkles className="h-8 w-8 text-primary" aria-hidden />
            <h3 className="mt-3 font-semibold">Always improving</h3>
            <p className="mt-2 text-sm text-muted-foreground">New tools, clearer thumbnails and performance improvements arrive in regular updates, announced on our WhatsApp Channel.</p>
          </article>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="text-3xl font-bold">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="glass-card group rounded-2xl p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="glass-card rounded-3xl p-8 text-center sm:p-12">
          <Image src="/logo.jpg" alt="UniTool app logo" width={72} height={72} className="mx-auto rounded-2xl" />
          <h2 className="mt-5 text-3xl font-bold">Download UniTool free today</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Join the users who replaced dozens of apps with one. UniTool 1.8.20 is available now on Google Play.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white">
              <Download className="h-5 w-5" /> Get it on Google Play
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold">
              <MessageCircle className="h-5 w-5" /> Join WhatsApp Channel
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-bold">
              <Image src="/logo.jpg" alt="UniTool app logo" width={32} height={32} className="rounded-lg" /> UniTool
            </p>
            <p className="mt-3 text-sm text-muted-foreground">99+ tools in one free Android app: video saver, status saver, private vault, PDF, image and AI tools.</p>
            <p className="mt-3 text-sm text-muted-foreground">Contact: <a href="mailto:zobifast@gmail.com" className="underline">zobifast@gmail.com</a></p>
          </div>
          <nav aria-label="Social links">
            <h3 className="font-semibold">Follow UniTool</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{s.label}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Legal links">
            <h3 className="font-semibold">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="/privacy" className="hover:text-foreground">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-foreground">Terms of Service</a></li>
              <li><a href="/account-deletion" className="hover:text-foreground">Account Deletion</a></li>
              <li><a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Google Play</a></li>
            </ul>
          </nav>
        </div>
        <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-muted-foreground">© 2026 UniTool. All rights reserved.</p>
      </footer>
    </main>
  );
}
