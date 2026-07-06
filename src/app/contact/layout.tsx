import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — HubVideo',
  description: 'Get in touch with HubVideo. Submit your questions, feedback, or support requests and we will respond within 24 to 48 hours.',
  alternates: { canonical: '/contact' },
  robots: { index: true, follow: true },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}