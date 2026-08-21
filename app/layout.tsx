import type { Metadata } from 'next';
import './globals.css';
import { FunnelProvider } from '@/lib/store';

export const metadata: Metadata = {
  title: 'Funnel Boost - Plateforme SaaS de Tunnels de Vente',
  description: 'Créez des tunnels de vente haute conversion avec éditeur visuel drag & drop, paiement Mobile Money (Chariow, Wave, Orange Money) et analytics.',
  openGraph: {
    title: 'Funnel Boost - SaaS Funnel Builder',
    description: 'La solution tout-en-un pour bâtir et automatiser vos tunnels de conversion.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased bg-[#F3F4F6] text-slate-900 min-h-screen" suppressHydrationWarning>
        <FunnelProvider>
          {children}
        </FunnelProvider>
      </body>
    </html>
  );
}
