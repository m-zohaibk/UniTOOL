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
    img: '/tools/video_saver.webp',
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
    img: '/tools/status_saver.webp',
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
    img: '/tools/pdf_tools.webp',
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
    img: '/tools/image_tools.webp',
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
    img: '/tools/private_media_vault.webp',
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
        <div className="mt-9 overflow-hidden rounded-3xl border border-white/10">
          <Image src={page.img} alt={page.alt} width={780} height={600} className="h-auto w-full" priority />
        </div>
        {page.body.map((para) => (
          <p key={para.slice(0, 24)} className="mt-6 leading-relaxed text-white/75">{para}</p>
        ))}
        <a href={PLAY_URL} target="_blank" rel="noopener noreferrer"
          className="btn-glow mt-10 inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-2xl shadow-indigo-600/40 transition hover:scale-[1.04]">
          Download UniTool Free on Google Play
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
        <p className="mt-10 text-xs text-white/40">Updated 18 December 2026 by the UniTool team.</p>
      </section>
    </main>
  );
}
