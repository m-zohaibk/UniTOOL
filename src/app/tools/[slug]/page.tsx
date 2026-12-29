import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.unitool.ai';
const BASE = 'https://unitool.qzz.io';

const PAGES: Record<string, { title: string; h1: string; desc: string; img: string; alt: string; body: string[]; faqs: { q: string; a: string }[] }> = {
  'video-downloader': {
    title: 'Best Video Downloader App for TikTok, Instagram & Facebook | UniTool',
    h1: 'Video Downloader App — TikTok, Instagram & Facebook',
    desc: 'Download TikTok, Instagram and Facebook videos in HD and extract MP3 audio with UniTool, the free all-in-one toolbox app with 99+ tools for Android.',
    img: '/screenshots/cat_media.webp',
    alt: 'UniTool video downloader app for TikTok Instagram and Facebook videos HD download MP3',
    body: [
      'UniTool Video Saver is a free video downloader app for Android. Paste a TikTok, Instagram or Facebook link and save the video in HD quality, or extract MP3 audio from the same link.',
      'YouTube downloading is not supported in UniTool, to comply with platform policies and copyright rules. Please only download videos you own or have permission to save.',
      'The downloader is one of 99+ tools inside UniTool, alongside a WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
    ],
    faqs: [
      { q: 'Which is the best video downloader app for TikTok and Facebook?', a: 'UniTool is a free Android video downloader for TikTok, Instagram and Facebook with HD saving and MP3 extraction, inside a 99+ tools all-in-one app.' },
      { q: 'Does UniTool download YouTube videos?', a: 'No. YouTube downloading is not supported in UniTool, to comply with platform policies.' },
      { q: 'Is the UniTool video downloader free?', a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan.' },
    ],
  },
  'status-saver': {
    title: 'WhatsApp Status Saver App — Save Status Photos & Videos in HD | UniTool',
    h1: 'WhatsApp Status Saver App',
    desc: 'Save WhatsApp status photos and videos in HD before they disappear with UniTool Status Saver, free inside the 99+ tools all-in-one Android app.',
    img: '/screenshots/cat_media.webp',
    alt: 'UniTool WhatsApp status saver app download status photos and videos HD',
    body: [
      'UniTool Status Saver saves WhatsApp status photos and videos in HD quality before they disappear after 24 hours. It works for WhatsApp and WhatsApp Business.',
      'Open a status in WhatsApp, come back to UniTool, and save it straight to your gallery with one tap. No screenshot, no quality loss.',
      'Status Saver is part of UniTool, a free all-in-one toolbox app with 99+ tools including a video downloader, private vault, PDF tools and image enhancer.',
    ],
    faqs: [
      { q: 'How do I save WhatsApp status videos?', a: 'View the status in WhatsApp, open UniTool Status Saver, and tap save. The photo or video is saved to your gallery in HD.' },
      { q: 'Does Status Saver work with WhatsApp Business?', a: 'Yes, UniTool Status Saver supports WhatsApp and WhatsApp Business statuses.' },
    ],
  },
  'pdf-tools': {
    title: 'Best PDF Tools App for Android — Merge, Split, Compress, PDF to Word | UniTool',
    h1: 'PDF Tools App for Android',
    desc: 'Merge, split, compress and convert PDF files on your phone, including PDF to Word, with UniTool free PDF tools inside the 99+ tools all-in-one app.',
    img: '/screenshots/cat_file.webp',
    alt: 'UniTool PDF tools app merge split compress convert PDF to Word Android',
    body: [
      'UniTool PDF Tools handle everyday PDF jobs on your phone: merge PDF files, split pages, compress large PDFs, convert PDF to Word, and lock PDFs with a password.',
      'Students and office users can finish assignments and documents without a computer or a separate PDF app.',
      'PDF Tools are part of UniTool, a free all-in-one toolbox app with 99+ tools including a video downloader, status saver, private vault and image enhancer.',
    ],
    faqs: [
      { q: 'Can I merge PDF files on my phone for free?', a: 'Yes, UniTool PDF Tools merge, split, compress and convert PDFs on Android, free to download on Google Play.' },
      { q: 'Does UniTool convert PDF to Word?', a: 'Yes, PDF to Word conversion is included in UniTool PDF Tools.' },
    ],
  },
  'enhance-images': {
    title: 'Enhance Images App — AI Photo Enhancer & Background Remover | UniTool',
    h1: 'Enhance Images — AI Photo Enhancer App',
    desc: 'Enhance blurry photos to HD, remove backgrounds, crop, resize and compress images with UniTool, free inside the 99+ tools all-in-one Android app.',
    img: '/screenshots/cat_image.webp',
    alt: 'UniTool enhance images AI photo enhancer background remover HD quality Android',
    body: [
      'UniTool Enhance Images makes blurry and low quality photos clearer and sharper, so old pictures and screenshots look HD again.',
      'Image Tools also remove backgrounds, crop, resize, compress and add filters, which helps with profile photos, product pictures and social posts.',
      'Enhance Images is part of UniTool, a free all-in-one toolbox app with 99+ tools including a video downloader, status saver, PDF tools and private vault.',
    ],
    faqs: [
      { q: 'How do I enhance a blurry photo on Android?', a: 'Open UniTool Enhance Images, pick the photo, and let the AI enhancer sharpen it to HD quality.' },
      { q: 'Can UniTool remove image backgrounds?', a: 'Yes, background remover is included in UniTool Image Tools.' },
    ],
  },
  'private-vault': {
    title: 'Private Vault App — Hide Photos & Videos with PIN | UniTool',
    h1: 'Private Vault App — Hide Photos and Videos',
    desc: 'Hide photos, videos and files behind a PIN with a decoy fake PIN and backup recovery code in UniTool Private Vault, free in the 99+ tools app.',
    img: '/screenshots/cat_file.webp',
    alt: 'UniTool private vault app hide lock photos videos PIN decoy fake PIN',
    body: [
      'UniTool Private Media Vault hides your photos, videos and files behind a PIN only you know, so private media stays out of your gallery.',
      'A decoy fake PIN opens an empty vault if someone forces you to unlock, and a backup recovery code helps if you forget your PIN.',
      'Private Vault is part of UniTool, a free all-in-one toolbox app with 99+ tools including a video downloader, status saver, PDF tools and image enhancer.',
    ],
    faqs: [
      { q: 'How do I hide photos on Android with a PIN?', a: 'Open UniTool Private Vault, set your PIN, and move photos and videos into the vault. They disappear from the gallery.' },
      { q: 'What is the decoy fake PIN in UniTool?', a: 'It is a second PIN that opens an empty decoy vault, keeping your real private files hidden.' },
    ],
  },
  'all-in-one-downloader': {
    title: "All-in-One Downloader App for TikTok, Instagram & Facebook | UniTool",
    h1: "All-in-One Downloader App",
    desc: "Download TikTok, Instagram and Facebook videos and MP3 audio from one link with UniTool all-in-one downloader, free inside the 99+ tools Android app.",
    img: '/screenshots/cat_media.webp',
    alt: "UniTool all in one downloader app TikTok Instagram Facebook video MP3 download",
    body: [
      "Download TikTok, Instagram and Facebook videos and MP3 audio from one link with UniTool all-in-one downloader, free inside the 99+ tools Android app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool all-in-one downloader app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'social-downloader': {
    title: "Social Downloader App \u2014 Save Social Media Videos Free | UniTool",
    h1: "Social Downloader App",
    desc: "UniTool social downloader saves TikTok, Instagram and Facebook videos in HD and extracts MP3, free inside the 99+ tools all-in-one toolbox app.",
    img: '/screenshots/cat_media.webp',
    alt: "UniTool social downloader app save TikTok Instagram Facebook videos",
    body: [
      "UniTool social downloader saves TikTok, Instagram and Facebook videos in HD and extracts MP3, free inside the 99+ tools all-in-one toolbox app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool social downloader app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'image-enhancer': {
    title: "Image Enhancer App \u2014 Enhance Photo Quality to HD with AI | UniTool",
    h1: "Image Enhancer App",
    desc: "Enhance blurry photos to HD quality with UniTool AI image enhancer, plus background remover and image tools, free in the 99+ tools Android app.",
    img: '/screenshots/cat_image.webp',
    alt: "UniTool image enhancer app AI enhance photo quality HD",
    body: [
      "Enhance blurry photos to HD quality with UniTool AI image enhancer, plus background remover and image tools, free in the 99+ tools Android app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool image enhancer app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'pdf-merger': {
    title: "PDF Merger App \u2014 Merge PDF Files Free on Android | UniTool",
    h1: "PDF Merger App",
    desc: "Merge PDF files free on your Android phone with UniTool PDF merger, plus split, compress and PDF to Word, inside the 99+ tools all-in-one app.",
    img: '/screenshots/cat_file.webp',
    alt: "UniTool PDF merger app merge PDF files free Android",
    body: [
      "Merge PDF files free on your Android phone with UniTool PDF merger, plus split, compress and PDF to Word, inside the 99+ tools all-in-one app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool pdf merger app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'background-remover': {
    title: "Background Remover App \u2014 Remove Photo Background Free | UniTool",
    h1: "Background Remover App",
    desc: "Remove photo backgrounds in seconds with UniTool background remover, plus image enhancer and editor, free inside the 99+ tools all-in-one Android app.",
    img: '/screenshots/cat_image.webp',
    alt: "UniTool background remover app remove photo background free",
    body: [
      "Remove photo backgrounds in seconds with UniTool background remover, plus image enhancer and editor, free inside the 99+ tools all-in-one Android app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool background remover app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'ringtone-maker': {
    title: "Ringtone Maker App \u2014 Make Custom Ringtones Free | UniTool",
    h1: "Ringtone Maker App",
    desc: "Make custom ringtones from your audio files with UniTool ringtone maker, free inside the 99+ tools all-in-one toolbox app for Android.",
    img: '/screenshots/cat_image.webp',
    alt: "UniTool ringtone maker app make custom ringtone free Android",
    body: [
      "Make custom ringtones from your audio files with UniTool ringtone maker, free inside the 99+ tools all-in-one toolbox app for Android.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool ringtone maker app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'wallpaper-app': {
    title: "HD Wallpaper App \u2014 4K Wallpapers Free for Android | UniTool",
    h1: "HD Wallpaper App",
    desc: "Download HD and 4K wallpapers for your Android phone with UniTool wallpaper app, free inside the 99+ tools all-in-one toolbox.",
    img: '/screenshots/cat_image.webp',
    alt: "UniTool HD wallpaper app 4K wallpapers free Android",
    body: [
      "Download HD and 4K wallpapers for your Android phone with UniTool wallpaper app, free inside the 99+ tools all-in-one toolbox.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool hd wallpaper app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'maths-solver': {
    title: "Maths Solver App \u2014 Solve Maths Step by Step | UniTool",
    h1: "Maths Solver App",
    desc: "Solve maths questions step by step with UniTool maths solver, plus age calculator and mobile comparison, free inside the 99+ tools Android app.",
    img: '/screenshots/cat_education.webp',
    alt: "UniTool maths solver app solve maths step by step",
    body: [
      "Solve maths questions step by step with UniTool maths solver, plus age calculator and mobile comparison, free inside the 99+ tools Android app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool maths solver app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'ai-writer': {
    title: "AI Writer App \u2014 Write Essays, Letters & Captions with AI | UniTool",
    h1: "AI Writer App",
    desc: "Write essays, letters and captions, paraphrase and fix grammar with UniTool AI writer, free inside the 99+ tools all-in-one Android app.",
    img: '/screenshots/cat_education.webp',
    alt: "UniTool AI writer app write essay letter caption paraphrase",
    body: [
      "Write essays, letters and captions, paraphrase and fix grammar with UniTool AI writer, free inside the 99+ tools all-in-one Android app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool ai writer app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'age-calculator': {
    title: "Age Calculator App \u2014 Calculate Exact Age Free | UniTool",
    h1: "Age Calculator App",
    desc: "Calculate your exact age in years, months and days with UniTool age calculator, free inside the 99+ tools all-in-one Android app.",
    img: '/screenshots/cat_education.webp',
    alt: "UniTool age calculator app calculate exact age",
    body: [
      "Calculate your exact age in years, months and days with UniTool age calculator, free inside the 99+ tools all-in-one Android app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool age calculator app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
  'visiting-card-maker': {
    title: "Visiting Card Maker App \u2014 Create Business Cards Free | UniTool",
    h1: "Visiting Card Maker App",
    desc: "Create professional visiting cards and business cards on your phone with UniTool, free inside the 99+ tools all-in-one Android app.",
    img: '/screenshots/cat_image.webp',
    alt: "UniTool visiting card maker app business card maker free",
    body: [
      "Create professional visiting cards and business cards on your phone with UniTool, free inside the 99+ tools all-in-one Android app.",
      'This tool is part of UniTool, a free all-in-one toolbox app for Android with 99+ tools including a TikTok, Instagram and Facebook video downloader, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. One app replaces dozens of single-purpose apps.',
      'Download UniTool free on Google Play and open this tool from the home screen. An account is optional, not required.',
    ],
    faqs: [
      { q: "Is the UniTool visiting card maker app free?", a: 'Yes, UniTool is free to download on Google Play, with an optional premium plan that removes ads.' },
      { q: 'What else does UniTool include?', a: 'UniTool includes 99+ tools in one app: video downloader, status saver, private vault, PDF tools, image enhancer, background remover, AI writer, maths solver, wallpapers and ringtone maker.' },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) return {};
  return {
    title: page.title,
    description: page.desc,
    alternates: { canonical: `${BASE}/tools/${slug}` },
    openGraph: { title: page.title, description: page.desc, url: `${BASE}/tools/${slug}`, siteName: 'UniTool', type: 'website', images: [{ url: page.img, alt: page.alt }] },
    twitter: { card: 'summary_large_image', title: page.title, description: page.desc, images: [page.img] },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'UniTool', item: BASE },
      { '@type': 'ListItem', position: 2, name: page.h1, item: `${BASE}/tools/${slug}` },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="aurora" aria-hidden><span className="aurora-orb" /></div>
      <section className="relative mx-auto max-w-4xl px-4 pb-20 pt-16">
        <nav aria-label="Breadcrumb" className="text-sm text-white/55">
          <a href="/" className="hover:text-white">UniTool</a> <span aria-hidden>/</span> <span className="text-white/85">{page.h1}</span>
        </nav>
        <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{page.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-white/70">{page.desc}</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-200">Android app · Published on Google Play · Free to download</p>
        <div className="mt-6">
          <a href={PLAY_URL} target="_blank" rel="noopener noreferrer"
            className="btn-glow inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-8 py-4 text-lg font-bold text-white shadow-2xl shadow-indigo-600/40 transition hover:scale-[1.04]">
            Download on Google Play — Free
          </a>
          <p className="mt-3 text-sm text-white/55">Is page se seedha Google Play par ja kar UniTool Android app install karen: <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="text-indigo-300 underline-offset-4 hover:underline">play.google.com/store/apps/details?id=com.unitool.ai</a></p>
        </div>
        <div className="phone-frame mx-auto mt-9 w-full max-w-xs overflow-hidden">
          <Image src={page.img} alt={page.alt} width={720} height={1275} className="h-auto w-full" priority />
        </div>
        {page.body.map((para) => (
          <p key={para.slice(0, 24)} className="mt-6 leading-relaxed text-white/75">{para}</p>
        ))}
        <a href={PLAY_URL} target="_blank" rel="noopener noreferrer"
          className="btn-glow mt-10 inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-2xl shadow-indigo-600/40 transition hover:scale-[1.04]">
          Download UniTool Free on Google Play — Android App
        </a>
        <h2 className="mt-16 text-3xl font-bold tracking-tight">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {page.faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
              <summary className="cursor-pointer font-semibold">{f.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{f.a}</p>
            </details>
          ))}
        </div>
        <nav aria-label="More UniTool tools" className="mt-14 flex flex-wrap gap-3 text-sm font-medium">
          {Object.entries(PAGES).filter(([s]) => s !== slug).map(([s, p]) => (
            <a key={s} href={`/tools/${s}`} className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">{p.h1}</a>
          ))}
          <a href="/" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 transition hover:bg-white/10">All 99+ Tools</a>
        </nav>
        <p className="mt-10 text-xs text-white/40">Updated 30 December 2026 by the UniTool team.</p>
      </section>
    </main>
  );
}
