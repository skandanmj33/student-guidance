import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../frontend/styles/globals.css';
import Header from '@/frontend/ui-components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Student Guidance Platform',
  description: 'Find your path to higher studies and entrance exams.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <main style={{ flex: 1 }}>
            {children}
          </main>
          <footer style={{
            borderTop: '1px solid var(--border)',
            padding: '4rem 0',
            backgroundColor: 'var(--secondary)',
            marginTop: 'auto',
            textAlign: 'center',
            color: '#94a3b8'
          }}>
            <div className="container">
              <p>&copy; {new Date().getFullYear()} Student Guidance Platform. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
