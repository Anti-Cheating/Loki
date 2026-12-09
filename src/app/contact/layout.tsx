import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Trueyy',
  description: 'Talk to the Trueyy team about interview integrity monitoring, pricing, security review, or a live demo.',
  alternates: { canonical: 'https://www.trueyy.com/contact' },
  openGraph: {
    title: 'Contact | Trueyy',
    description: 'Talk to the Trueyy team about interview integrity monitoring, pricing or a live demo.',
    url: 'https://www.trueyy.com/contact',
    siteName: 'Trueyy',
    type: 'website',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Trueyy',
    description: 'Talk to the Trueyy team about interview integrity monitoring, pricing or a live demo.',
    images: ['/opengraph-image'],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
