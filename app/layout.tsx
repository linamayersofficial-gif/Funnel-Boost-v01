import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { FunnelProvider } from '@/lib/store';
import { SpeedInsights } from '@vercel/speed-insights/next';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Funnel Boost - Plateforme SaaS de Tunnels de Vente',
  description: 'Boostez vos ventes. Simplifiez votre succès. Créez des tunnels de conversion avec éditeur visuel, paiements Mobile Money et analytics.',
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
  openGraph: {
    title: 'Funnel Boost - SaaS Funnel Builder',
    description: 'Boostez vos ventes. Simplifiez votre succès.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`scroll-smooth ${poppins.variable}`} suppressHydrationWarning>
      <body className={`antialiased font-sans bg-[#F1F5F9] text-[#0F172A] min-h-screen ${poppins.className}`} suppressHydrationWarning>
        <FunnelProvider>
          {children}
        </FunnelProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}

