import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Madajabbar Palapa Hakim | Automation Consultant & RPA Freelancer',
  description: 'Hire Madajabbar Palapa Hakim, an expert Automation Consultant and Freelance RPA Developer. Specializing in UiPath, business process optimization, and custom automated workflows.',
  keywords: [
    'Madajabbar Palapa Hakim',
    'Automation Consultant',
    'Freelancer RPA',
    'Freelancer',
    'Freelancer Automation',
    'RPA Developer Indonesia',
    'UiPath Freelance Developer',
    'Business Process Automation',
    'Agentic Workflow Optimization'
  ],
  authors: [{ name: 'Madajabbar Palapa Hakim' }],
  creator: 'Madajabbar Palapa Hakim',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Madajabbar Palapa Hakim | Automation Consultant',
    description: 'Expert freelance automation consultant helping businesses reduce manual work by up to 70% with custom RPA solutions.',
    siteName: 'Madajabbar Palapa Hakim Portfolio',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
