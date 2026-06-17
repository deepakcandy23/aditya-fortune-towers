import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aditya Fortune Towers – Premium Residential Community | Madhurawada, Visakhapatnam',
  description: 'Aditya Fortune Towers is a premium residential apartment community in Midhilapuri VUDA Colony, Madhurawada, Visakhapatnam. Smart, connected community management platform for residents.',
  keywords: 'Aditya Fortune Towers, apartments Madhurawada, premium apartments Visakhapatnam, residential community Vizag, apartment community management',
  openGraph: {
    title: 'Aditya Fortune Towers – Premium Residential Community',
    description: 'A Smart, Connected, and Thriving Community in Madhurawada, Visakhapatnam',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
