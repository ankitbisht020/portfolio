import './globals.css';
import { Poppins } from 'next/font/google';
import Providers from './providers';
import { SITE_URL } from '@/lib/siteUrl';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

// Page-level title/description come from Firebase in app/page.jsx (generateMetadata).
export const metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/favicon.ico' },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9fafb' },
    { media: '(prefers-color-scheme: dark)', color: '#120f16' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.className} font-poppins bg-gray-100/50 dark:bg-grey-900 text-black dark:text-white overflow-x-hidden`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
