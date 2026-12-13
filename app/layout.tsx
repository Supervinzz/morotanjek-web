import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jl. Morotanjek - Portal Komunitas',
  description: 'Website resmi Jalan Morotanjek, RT 2 RW 13, Purwoasri, Singosari, Malang',
  keywords: ['morotanjek', 'purwoasri', 'singosari', 'malang', 'komunitas'],
  openGraph: {
    title: 'Jl. Morotanjek - Portal Komunitas',
    description: 'Website resmi Jalan Morotanjek, RT 2 RW 13, Purwoasri, Singosari, Malang',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="bg-white dark:bg-slate-950 transition-colors">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
