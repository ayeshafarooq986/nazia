import React, { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

type Props = { children: ReactNode };

const Layout = ({ children }: Props) => {
  return (
    <html lang="en">
      <body>
        <header className="bg-gray-900 text-white p-4">
          <nav className="flex gap-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-gray-900 text-white p-4 text-center">
          © 2025 GamingSite
        </footer>
      </body>
    </html>
  );
};

export default Layout;
