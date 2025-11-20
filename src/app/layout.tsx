// src/app/layout.tsx

import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'AI Chatbot Support',
  description: 'Professional AI-powered chat assistant',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
      </head>
      <body>{children}</body>
    </html>
  );
}
