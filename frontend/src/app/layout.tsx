import type { Metadata } from 'next';
import './globals.css';

import AnnouncementBar from '@/components/AnnouncementBar';

import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'SCENT HAVEN | Premium Fragrances & Fashion',
  description:
    'Discover premium perfumes, fragrances and fashion at SCENT HAVEN.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-charcoal-50 overflow-x-hidden">

        {/* =========================
            TOP ANNOUNCEMENT BAR
        ========================== */}
        <AnnouncementBar />

        {/* =========================
            AUTH PROVIDER
        ========================== */}
        <AuthProvider>

          {/* =========================
              CART PROVIDER
          ========================== */}
          <CartProvider>

            <div className="min-h-screen w-full">

              {/* =========================
                  SIDEBAR / NAVBAR
              ========================== */}
              <Navbar />

              {/* =========================
                  MAIN WEBSITE AREA
              ========================== */}
              <div
                className="
                  min-h-screen
                  w-full
                  lg:ml-64
                  lg:w-[calc(100%-16rem)]
                  flex
                  flex-col
                "
              >

                {/* =========================
                    PAGE CONTENT
                ========================== */}
                <main className="flex-1 w-full min-w-0">
                  {children}
                </main>

                {/* =========================
                    FOOTER
                ========================== */}
                <Footer />

              </div>

              {/* =========================
                  FLOATING WHATSAPP BUTTON
              ========================== */}
              <WhatsAppButton />

            </div>

          </CartProvider>

        </AuthProvider>

      </body>
    </html>
  );
}