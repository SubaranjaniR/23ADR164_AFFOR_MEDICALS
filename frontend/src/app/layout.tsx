import type { Metadata } from 'next';
import './globals.css';
import { AppThemeProvider } from '../components/AppThemeProvider';

export const metadata: Metadata = {
  title: 'AffordMed Notifications',
  description: 'Stage 2 frontend dashboard for AffordMed notifications.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppThemeProvider>{children}</AppThemeProvider>
      </body>
    </html>
  );
}
