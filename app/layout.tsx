import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Starex Moto - Мотозапчасти',
  description: 'Найти все детали для своего мотоцикла в одном месте.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} font-sans bg-white text-black selection:bg-red-600 selection:text-white`} suppressHydrationWarning>
        <div className="flex flex-col min-h-screen border-[8px] md:border-[16px] border-black">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
