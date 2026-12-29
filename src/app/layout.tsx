import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

const baseUrl = 'https://unitool.qzz.io';
const playUrl = 'https://play.google.com/store/apps/details?id=com.unitool.ai';
const title = 'UniTool — Best All-in-One Toolbox App for Android | 99+ Tools in One App';
const description = 'UniTool is one of the best all-in-one toolbox apps for Android in 2026: 99+ tools in one free app including TikTok, Instagram and Facebook video downloader with share to download, WhatsApp status saver, private vault, PDF tools, image enhancer, AI writer and maths solver. Download free on Google Play.';

const sameAs = [
  'https://www.instagram.com/unitoolapp/',
  'https://www.youtube.com/@unitoolapp',
  'https://www.tiktok.com/@app2try',
  'https://www.facebook.com/profile.php?id=61597864730062',
  'https://www.linkedin.com/company/unitoolapp/',
  'https://www.threads.com/@unitoolapp',
  'https://www.pinterest.com/unitoolapp/',
  'https://whatsapp.com/channel/0029VbEd4enFMqrfPD1EcI05',
];

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title,
  description,
  keywords: [
    'UniTool', 'all in one tools app', 'video saver', 'video downloader',
    'TikTok video downloader', 'Instagram video downloader', 'best all in one app', 'top all in one apps', 'best toolbox app Android', 'best app 2026', 'all in one app for Android', 'video downloader app', 'status saver app', 'PDF tools app', 'photo vault app', 'image enhancer app', 'ek app mein sab tools', 'sab tools ek app mein', 'video download karne wala app', 'status save karne wala app',
    'Facebook video downloader', 'WhatsApp status saver', 'status downloader',
    'private media vault', 'hide photos and videos', 'PDF tools', 'merge PDF',
    'split PDF', 'compress PDF', 'PDF to Word', 'image enhancer', 'background remover',
    'AI writer', 'maths solver', 'HD wallpapers', 'ringtone maker', 'utility app',
    'toolbox app', 'Android tools app',
  ],
  alternates: { canonical: baseUrl },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  icons: { icon: '/logo.jpg', apple: '/logo.jpg' },
  openGraph: {
    title,
    description,
    url: baseUrl,
    siteName: 'UniTool',
    images: [{ url: '/og-image.jpg', width: 1408, height: 1520, alt: 'UniTool — 99+ Tools in One App' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.jpg'],
  },
  verification: { google: 'googleb17692b171432178' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'UniTool',
    alternateName: 'UniTool: All in One Toolbox',
    operatingSystem: 'Android',
    applicationCategory: 'UtilitiesApplication',
    softwareVersion: '1.8.21',
    url: baseUrl,
    downloadUrl: playUrl,
    installUrl: playUrl,
    description,
    image: `${baseUrl}/og-image.jpg`,
    screenshot: [
      `${baseUrl}/screenshots/premium_home.webp`,
      `${baseUrl}/screenshots/01_home.webp`,
      `${baseUrl}/screenshots/02_enhance.webp`,
      `${baseUrl}/screenshots/03_video.webp`,
      `${baseUrl}/screenshots/04_pdf.webp`,
      `${baseUrl}/screenshots/05_image_tools.webp`,
      `${baseUrl}/screenshots/06_status.webp`,
      `${baseUrl}/screenshots/07_vault.webp`,
      `${baseUrl}/screenshots/08_games.webp`,
                                              ],
    featureList: [
      'Video Saver — TikTok, Instagram, Facebook video downloader with MP3',
      'WhatsApp Status Saver',
      'Private Media Vault with PIN and decoy fake PIN',
      'PDF Tools — merge, split, compress, convert',
      'Image Tools — enhance image, background remover',
      'AI Writer',
      'Maths Solver',
      'HD Wallpapers, Ringtone Maker and Mini Games',
      'Share to download: share a link to UniTool and downloading starts automatically',
      'Share photos and files straight into the Private Vault',
      'Premium ivory, navy and gold design with Cormorant Garamond typography',
    ],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    author: { '@type': 'Organization', name: 'UniTool', url: baseUrl, email: 'zobifast@gmail.com', sameAs },
    sameAs,
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'UniTool',
    url: baseUrl,
    description,
    publisher: { '@type': 'Organization', name: 'UniTool', url: baseUrl, logo: `${baseUrl}/logo.jpg`, sameAs },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'UniTool',
    url: baseUrl,
    logo: `${baseUrl}/logo.jpg`,
    email: 'zobifast@gmail.com',
    sameAs,
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </head>
      <body className="font-body antialiased min-h-screen bg-background text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
