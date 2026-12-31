import type { Metadata } from 'next';
import Image from 'next/image';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.unitool.ai';
const BASE = 'https://unitool.qzz.io';

const TOOL_LINKS: [string, string][] = [
  ['video-downloader', 'Video Downloader'], ['all-in-one-downloader', 'All-in-One Downloader'],
  ['social-downloader', 'Social Downloader'], ['status-saver', 'WhatsApp Status Saver'],
  ['pdf-tools', 'PDF Tools'], ['pdf-merger', 'PDF Merger'], ['enhance-images', 'Enhance Images'],
  ['image-enhancer', 'Image Enhancer'], ['background-remover', 'Background Remover'],
  ['private-vault', 'Private Vault'], ['ringtone-maker', 'Ringtone Maker'],
  ['wallpaper-app', 'HD Wallpaper App'], ['maths-solver', 'Maths Solver'],
  ['ai-writer', 'AI Writer'], ['age-calculator', 'Age Calculator'],
  ['visiting-card-maker', 'Visiting Card Maker'],
];

const SHOTS: [string, string, string][] = [
  ['/screenshots/cat_home_light.webp', 'UniTool app of the year 2027 candidate home screen 99 plus tools premium design', 'Premium Home'],
  ['/screenshots/cat_media.webp', 'UniTool media tools video downloader status saver share to download', 'Media Tools'],
  ['/screenshots/cat_image.webp', 'UniTool image and design tools enhance images background remover', 'Image and Design'],
  ['/screenshots/cat_file.webp', 'UniTool file tools PDF tools private vault PIN lock', 'File Tools and Vault'],
  ['/screenshots/cat_education.webp', 'UniTool education tools AI writer maths solver', 'Education'],
  ['/screenshots/cat_utility.webp', 'UniTool utility tools age calculator mobile comparison', 'Utility Tools'],
  ['/screenshots/cat_entertainment.webp', 'UniTool entertainment ringtone maker games wallpapers', 'Entertainment'],
  ['/screenshots/cat_home_dark.webp', 'UniTool dark mode premium navy gold home screen', 'Dark Mode'],
];

type Page = { title: string; h1: string; desc: string; intro: string[]; points: [string, string][]; faqs: { q: string; a: string }[] };

export const SEO_PAGES: Record<string, Page> = {
  'best-all-in-one-app': {
    title: 'Best All-in-One App for Android 2027 — 99+ Tools in One App | UniTool',
    h1: 'Best All-in-One App for Android',
    desc: 'Looking for the best all-in-one app for Android? UniTool packs 99+ tools in one free app: video downloader, status saver, private vault, PDF tools, image enhancer and more.',
    intro: [
      'If you are searching for the best all-in-one app for Android, the real test is simple: how many separate apps can it replace? UniTool brings 99+ everyday tools into one free Android app, so one install covers downloading, documents, photos, privacy, study help and entertainment.',
      'Instead of a separate video downloader, WhatsApp status saver, photo vault, PDF editor, image enhancer and calculator filling your phone, you open UniTool and pick the tool you need. An account is optional, not required.',
    ],
    points: [
      ['Video downloader built in', 'Save TikTok, Instagram and Facebook videos in HD and extract MP3 audio from the same link. YouTube downloading is not supported, to comply with platform policies.'],
      ['Privacy and documents', 'Hide photos and videos in a PIN protected private vault with a decoy fake PIN, and merge, split, compress or convert PDF files on your phone.'],
      ['Photos and study help', 'Enhance blurry images to HD, remove backgrounds, write with the AI writer and solve maths step by step.'],
      ['Free on Google Play', 'UniTool is published on Google Play and free to download, with an optional premium plan that removes ads.'],
    ],
    faqs: [
      { q: 'What is the best all-in-one app for Android?', a: 'UniTool is a strong choice for the best all-in-one app: 99+ tools in one free Android app, including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver.' },
      { q: 'Is UniTool free to download?', a: 'Yes. UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'How many tools does UniTool have?', a: 'UniTool includes 99+ tools in one app across media, files, images, education, utilities and entertainment.' },
    ],
  },
  'app-of-the-year-2027': {
    title: 'App of the Year 2027 — Top Android App to Watch | UniTool',
    h1: 'App of the Year 2027: A Top Android App to Watch',
    desc: 'Searching for the app of the year 2027? UniTool is a top Android app to watch, with 99+ tools in one free app: downloader, status saver, vault, PDF and image tools.',
    intro: [
      'Every year people search for the app of the year, the one app worth keeping on every phone. For 2027, the apps that stand out are the ones that do more with less space, and that is exactly what UniTool is built for: 99+ tools in one free Android app.',
      'To be clear and honest: UniTool has not won an official app of the year award. This page explains why it belongs on a 2027 top apps shortlist, based on its features, so you can judge for yourself and try it free.',
    ],
    points: [
      ['One app, 99+ tools', 'Video downloader, status saver, private vault, PDF tools, image enhancer, AI writer, maths solver, wallpapers, ringtones and games in a single install.'],
      ['Replaces dozens of apps', 'One toolbox instead of many single-purpose apps means less storage used and fewer updates to manage.'],
      ['Built for everyday jobs', 'Downloading a status before it disappears, merging a PDF for class, enhancing a photo, hiding private media: daily tasks, one tap away.'],
      ['Share to download, share to vault', 'Share a TikTok, Instagram or Facebook link to UniTool and downloading starts automatically. Share photos and files straight into the Private Vault.'],
      ['Free to try', 'Published on Google Play and free to download, so anyone can test it before deciding.'],
    ],
    faqs: [
      { q: 'Which app could be app of the year 2027?', a: 'UniTool is a top Android app to watch for 2027 because it packs 99+ tools in one free app. It has not won an official award; it is a strong shortlist candidate based on features.' },
      { q: 'Has UniTool won an app of the year award?', a: 'No. UniTool has not won an official app of the year award. This page presents it as a top choice to try, based on its 99+ tools and free availability on Google Play.' },
      { q: 'Where can I download UniTool?', a: 'UniTool is published on Google Play for Android and free to download.' },
    ],
  },
  'best-android-apps-2027': {
    title: 'Best Android Apps 2027 — Top Apps to Install | UniTool',
    h1: 'Best Android Apps 2027',
    desc: 'The best Android apps 2027 list should include a true all-in-one toolbox. UniTool gives 99+ tools in one free app: downloader, status saver, vault, PDF and AI tools.',
    intro: [
      'The best Android apps of 2027 are the ones you actually open every day. A toolbox app earns its place when it replaces many single-purpose apps, and UniTool does that with 99+ tools in one free Android app.',
      'This page is a feature-based shortlist entry, not an official ranking. It shows what UniTool includes so you can compare it with other top Android apps and decide.',
    ],
    points: [
      ['Media tools', 'TikTok, Instagram and Facebook video downloader with MP3 extraction, plus a WhatsApp status saver in HD.'],
      ['File and privacy tools', 'PDF merge, split, compress and convert, and a PIN protected private vault with decoy fake PIN.'],
      ['Image and AI tools', 'AI image enhancer, background remover, AI writer and step-by-step maths solver.'],
      ['Extras included', 'HD wallpapers, ringtone maker, visiting card maker, age calculator and instant mini games.'],
    ],
    faqs: [
      { q: 'What are the best Android apps in 2027?', a: 'Top Android apps in 2027 include all-in-one toolbox apps like UniTool, which packs 99+ tools in one free app: video downloader, status saver, private vault, PDF tools, image enhancer, AI writer and maths solver.' },
      { q: 'Is UniTool free?', a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan.' },
    ],
  },
  'top-all-in-one-apps': {
    title: 'Top All-in-One Apps for Android — 99+ Tools in One App | UniTool',
    h1: 'Top All-in-One Apps for Android',
    desc: 'Comparing the top all-in-one apps for Android? UniTool stands out with 99+ tools in one free app: video downloader, status saver, private vault, PDF and image tools.',
    intro: [
      'When people compare the top all-in-one apps for Android, they usually check three things: how many tools are included, whether the tools are genuinely useful, and whether the app is free. UniTool covers all three with 99+ tools in one free Android app.',
      'Below is a plain feature comparison of what a top all-in-one app should include, and how UniTool matches it.',
    ],
    points: [
      ['Downloader included', 'Many toolbox apps skip downloading. UniTool includes a TikTok, Instagram and Facebook video downloader with MP3 extraction.'],
      ['Status saver and vault', 'Save WhatsApp statuses in HD and hide private photos and videos behind a PIN with a decoy fake PIN.'],
      ['Documents and images', 'PDF tools for merge, split, compress and convert, plus AI image enhancer and background remover.'],
      ['Study and utility tools', 'AI writer, maths solver, age calculator, mobile comparison, wallpapers and ringtone maker.'],
    ],
    faqs: [
      { q: 'What are the top all-in-one apps for Android?', a: 'UniTool is among the top all-in-one apps to try: 99+ tools in one free Android app, including a video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver.' },
      { q: 'Why choose UniTool over single-purpose apps?', a: 'One install replaces dozens of apps, saving storage and time, and UniTool is free on Google Play.' },
    ],
  },
  'best-toolbox-app': {
    title: 'Best Toolbox App for Android — 99+ Tools in One Toolbox | UniTool',
    h1: 'Best Toolbox App for Android',
    desc: 'The best toolbox app for Android should hold every everyday tool. UniTool is a free toolbox with 99+ tools: downloader, status saver, vault, PDF, image and AI tools.',
    intro: [
      'A toolbox app is only as good as the tools inside it. UniTool is built as one complete Android toolbox with 99+ tools, organised into media, files, images, education, utilities and entertainment.',
      'Open the toolbox, pick the tool, finish the job. No hunting through a folder of separate apps.',
    ],
    points: [
      ['Media toolbox', 'Video downloader for TikTok, Instagram and Facebook, WhatsApp status saver and video tools.'],
      ['File toolbox', 'PDF tools and a private media vault with PIN, decoy fake PIN and backup recovery code.'],
      ['Image and design toolbox', 'Enhance images, remove backgrounds, HD wallpapers and visiting card maker.'],
      ['Education and utility toolbox', 'AI writer, maths solver, age calculator, mobile comparison, ringtone maker and games.'],
    ],
    faqs: [
      { q: 'What is the best toolbox app for Android?', a: 'UniTool is a strong choice for the best toolbox app: 99+ tools in one free Android app, covering media, files, images, education, utilities and entertainment.' },
      { q: 'Is the UniTool toolbox free?', a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
    ],
  },
  'how-to-download-tiktok-video': {
    title: 'How to Download TikTok, Instagram & Facebook Videos on Android | UniTool',
    h1: 'How to Download TikTok, Instagram and Facebook Videos',
    desc: 'Step by step: download TikTok, Instagram and Facebook videos in HD or MP3 on Android by sharing the link to UniTool. Free video downloader app.',
    intro: [
      'The easiest way to download a TikTok, Instagram or Facebook video on Android is the share method: tap Share on the video, choose Download video for UniTool, and the link is pasted and searched automatically. You only pick MP4 quality or MP3 audio.',
      'You can also copy the link and paste it inside UniTool Video Saver. Only download videos you own or have permission to save. YouTube downloading is not supported in UniTool.',
    ],
    points: [
      ['Step 1: Share the video', 'In TikTok, Instagram or Facebook, tap Share on the video you want to keep.'],
      ['Step 2: Choose UniTool', 'Select Download video in the share sheet. UniTool opens the downloader with your link ready.'],
      ['Step 3: Pick MP4 or MP3', 'Choose the video quality, or MP3 if you only need the audio.'],
      ['Step 4: Watch offline', 'The file saves to your phone, ready without internet or data.'],
    ],
    faqs: [
      { q: 'How do I download a TikTok video on Android?', a: 'Tap Share on the TikTok video, choose Download video for UniTool, pick MP4 quality, and the video saves to your phone.' },
      { q: 'Can I download Instagram reels and Facebook videos too?', a: 'Yes, the same share method works for Instagram and Facebook videos in UniTool.' },
      { q: 'Can I save only the audio as MP3?', a: 'Yes, choose MP3 from the format list to extract audio from the same link.' },
    ],
  },
  'how-to-save-whatsapp-status': {
    title: 'How to Save WhatsApp Status Photos & Videos in HD | UniTool',
    h1: 'How to Save WhatsApp Status in HD',
    desc: 'Save WhatsApp status photos and videos before they disappear in 24 hours. Step by step guide using UniTool Status Saver, free for Android.',
    intro: [
      'WhatsApp statuses disappear after 24 hours, but you can save them in original HD quality. View the status in WhatsApp first, then open UniTool Status Saver and tap save.',
      'This works for WhatsApp and WhatsApp Business, for both photo and video statuses, without screenshots or quality loss.',
    ],
    points: [
      ['Step 1: View the status', 'Open WhatsApp and watch the status fully so it loads on your phone.'],
      ['Step 2: Open Status Saver', 'Open UniTool and tap Status Saver in Media Tools.'],
      ['Step 3: Tap save', 'Save the photo or video straight to your gallery.'],
      ['Keep it private', 'Move saved statuses into the UniTool Private Vault if you want them hidden.'],
    ],
    faqs: [
      { q: 'How do I save a WhatsApp status video?', a: 'View it in WhatsApp, open UniTool Status Saver, and tap save. It is saved to your gallery in HD.' },
      { q: 'Does the other person know I saved their status?', a: 'WhatsApp does not notify anyone when a status is saved with a status saver app.' },
    ],
  },
  'how-to-merge-pdf-on-phone': {
    title: 'How to Merge PDF Files on Your Phone Free | UniTool',
    h1: 'How to Merge PDF Files on Android',
    desc: 'Merge, split, compress and convert PDF files on your Android phone free with UniTool PDF Tools. No computer and no website upload needed.',
    intro: [
      'Merging PDF files on a phone takes under a minute: open UniTool PDF Tools, choose merge, select your files in order, and save one combined PDF.',
      'The same tools split pages, compress large PDFs for email, and convert PDF to Word, all on the device.',
    ],
    points: [
      ['Step 1: Open PDF Tools', 'Find PDF Tools in UniTool File Tools category.'],
      ['Step 2: Select files', 'Pick the PDFs in the order you want them joined.'],
      ['Step 3: Merge and save', 'Tap merge and save the combined file.'],
      ['More PDF jobs', 'Split, compress, lock and convert PDF to Word from the same screen.'],
    ],
    faqs: [
      { q: 'How do I merge PDF files on Android for free?', a: 'Open UniTool PDF Tools, choose merge, select your PDFs in order, and save one combined file. UniTool is free on Google Play.' },
      { q: 'Can I compress a PDF before emailing it?', a: 'Yes, UniTool PDF Tools include compress, split and PDF to Word conversion.' },
    ],
  },
  'how-to-hide-photos-on-android': {
    title: 'How to Hide Photos & Videos on Android with a PIN | UniTool',
    h1: 'How to Hide Photos and Videos on Android',
    desc: 'Hide photos, videos and files behind a PIN with a decoy fake PIN using UniTool Private Vault. Free photo vault inside the 99+ tools app.',
    intro: [
      'To hide photos on Android, move them into a PIN protected vault so they disappear from the gallery. In UniTool, share any photo or file and choose Add to Private Vault, then unlock with your PIN.',
      'A decoy fake PIN opens an empty vault if someone forces you to unlock, and a backup recovery code protects you if you forget your PIN.',
    ],
    points: [
      ['Step 1: Set your PIN', 'Open Private Vault in UniTool and create your PIN.'],
      ['Step 2: Add media', 'Add photos and videos, or share them to Add to Private Vault from the gallery.'],
      ['Step 3: Hidden from gallery', 'Vault files no longer appear in your gallery or file manager.'],
      ['Decoy protection', 'A second fake PIN opens an empty decoy vault.'],
    ],
    faqs: [
      { q: 'How do I hide photos on Android?', a: 'Open UniTool Private Vault, set a PIN, and move photos and videos into the vault. They disappear from the gallery.' },
      { q: 'What if I forget my vault PIN?', a: 'UniTool gives a backup recovery code when you set up the vault, so keep it safe.' },
    ],
  },

};

export function seoMetadata(slug: string): Metadata {
  const page = SEO_PAGES[slug];
  return {
    title: page.title,
    description: page.desc,
    keywords: ['UniTool','all in one app','video downloader app','status saver','pdf tools','private vault','best android apps 2027'],
    alternates: { canonical: `${BASE}/${slug}` },
    openGraph: { title: page.title, description: page.desc, url: `${BASE}/${slug}`, siteName: 'UniTool', type: 'website', images: [{ url: '/og-image.jpg', alt: page.h1 }] },
    twitter: { card: 'summary_large_image', title: page.title, description: page.desc, images: ['/og-image.jpg'] },
  };
}

function PlayButton({ label }: { label: string }) {
  return (
    <a href={PLAY_URL} target="_blank" rel="noopener noreferrer"
      className="btn-glow inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-8 py-4 text-lg font-bold text-white shadow-2xl shadow-indigo-600/40 transition hover:scale-[1.04]">
      {label}
    </a>
  );
}

export default function SeoLanding({ slug }: { slug: string }) {
  const page = SEO_PAGES[slug];
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'UniTool', item: BASE },
      { '@type': 'ListItem', position: 2, name: page.h1, item: `${BASE}/${slug}` },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const appSchema = {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'UniTool', operatingSystem: 'Android', applicationCategory: 'UtilitiesApplication',
    url: `${BASE}/${slug}`, downloadUrl: PLAY_URL,
    description: page.desc,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <div className="aurora" aria-hidden><span className="aurora-orb" /></div>
      <section className="relative mx-auto max-w-4xl px-4 pb-20 pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-white/55">
          <a href="/" className="hover:text-white">UniTool</a> <span aria-hidden>/</span> <span className="text-white/85">{page.h1}</span>
        </nav>
        <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{page.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-white/70">{page.desc}</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-200">Android app · Published on Google Play · Free to download · 99+ tools</p>
        <div className="mt-6">
          <PlayButton label="Download on Google Play — Free" />
          <p className="mt-3 text-sm text-white/55">Is page se seedha Google Play par ja kar UniTool Android app install karen: <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="text-indigo-300 underline-offset-4 hover:underline">play.google.com/store/apps/details?id=com.unitool.ai</a></p>
        </div>
        {page.intro.map((para) => (
          <p key={para.slice(0, 24)} className="mt-6 leading-relaxed text-white/75">{para}</p>
        ))}
        <h2 className="mt-14 text-3xl font-bold tracking-tight">Why UniTool belongs on this list</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {page.points.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{d}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-14 text-3xl font-bold tracking-tight">Latest UniTool screenshots</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SHOTS.map(([src, alt, caption]) => (
            <figure key={src} className="overflow-hidden rounded-2xl border border-white/10">
              <Image src={src} alt={alt} width={720} height={1280} className="h-auto w-full" />
              <figcaption className="bg-white/[0.04] px-3 py-2 text-center text-xs font-medium text-white/70">{caption}</figcaption>
            </figure>
          ))}
        </div>
        <h2 className="mt-14 text-3xl font-bold tracking-tight">Explore all 99+ tools</h2>
        <nav aria-label="UniTool tool pages" className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
          {TOOL_LINKS.map(([s, label]) => (
            <a key={s} href={`/tools/${s}`} className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">{label}</a>
          ))}
          <a href="/" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">All 99+ Tools</a>
        </nav>
        <h2 className="mt-16 text-3xl font-bold tracking-tight">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {page.faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12">
          <PlayButton label="Download UniTool Free on Google Play — Android App" />
        </div>
        <nav aria-label="More UniTool guides" className="mt-14 flex flex-wrap gap-3 text-sm font-medium">
          {Object.entries(SEO_PAGES).filter(([s]) => s !== slug).map(([s, p]) => (
            <a key={s} href={`/${s}`} className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">{p.h1}</a>
          ))}
        </nav>
        <p className="mt-10 text-xs text-white/40">Updated 31 December 2026 by the UniTool team. UniTool has not won an official app of the year award; these pages present its features honestly so you can compare and decide.</p>
      </section>
    </main>
  );
}
