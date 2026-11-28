'use client';

import Image from 'next/image';
import Link from 'next/link';

const WHATSAPP_NUMBER = '923281292023';

const INSTAGRAM_URL =
  'https://www.instagram.com/the_scent_haven?igsh=MWFxYzlodmtpeWc1dg==';

// Facebook ka link baad mein yahan replace kar dena
const FACEBOOK_URL = 'https://www.facebook.com/';

export default function Footer() {
  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=` +
    encodeURIComponent(
      'Hello SCENT HAVEN, I need help with my order.'
    );

  return (
    <footer className="border-t border-yellow-500/20 bg-black text-gray-400">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>

            {/* LOGO */}
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="Scent Heaven Home"
            >
              <div
                className="
                  relative
                  w-32
                  h-32
                  bg-white
                  rounded-lg
                  overflow-hidden
                  flex
                  items-center
                  justify-center
                "
              >
                <Image
                  src="/logo.jpeg"
                  alt="Scent Heaven"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>

            <p className="mt-4 text-sm leading-7 max-w-xs">
              Premium fragrances and fashion, curated for those
              who appreciate elegance, quality and individuality.
            </p>

            {/* SOCIAL ICONS */}
            <div className="mt-6 flex gap-3">

              {/* WHATSAPP */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  w-10
                  h-10
                  rounded-full
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-green-400
                  hover:border-green-400
                  hover:bg-green-400/10
                  hover:scale-110
                  transition-all
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .17 5.33.17 11.88c0 2.09.55 4.13 1.59 5.93L.1 24l6.34-1.66a11.87 11.87 0 0 0 5.6 1.42h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.41-8.4ZM12.05 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.67-.23-.38a9.9 9.9 0 0 1-1.52-5.26C2.13 6.42 6.58 1.98 12.05 1.98c2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.9 7.01c0 5.47-4.44 9.91-9.91 9.91Zm5.43-7.42c-.3-.15-1.78-.88-2.05-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46s1.06 2.85 1.21 3.05c.15.2 2.08 3.18 5.03 4.46.7.3 1.25.48 1.68.61.71.23 1.35.2 1.86.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </a>

              {/* INSTAGRAM */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  w-10
                  h-10
                  rounded-full
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-pink-400
                  hover:border-pink-400
                  hover:bg-pink-400/10
                  hover:scale-110
                  transition-all
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-none stroke-current"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                  />

                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                  />

                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    className="fill-current stroke-none"
                  />
                </svg>
              </a>

              {/* FACEBOOK */}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
                  w-10
                  h-10
                  rounded-full
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-blue-400
                  hover:border-blue-400
                  hover:bg-blue-400/10
                  hover:scale-110
                  transition-all
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.7V4.95c-.3-.04-1.33-.13-2.54-.13-2.51 0-4.23 1.53-4.23 4.34V11H7.1v3h2.83v8h3.57Z" />
                </svg>
              </a>

            </div>
          </div>

          {/* SHOP */}
          <div>
            <h3 className="text-yellow-500 text-sm tracking-[0.2em]">
              SHOP
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">

              <Link
                href="/"
                className="hover:text-yellow-500 transition"
              >
                Home
              </Link>

              <Link
                href="/products"
                className="hover:text-yellow-500 transition"
              >
                All Products
              </Link>

              <Link
                href="/products?type=PERFUME"
                className="hover:text-yellow-500 transition"
              >
                Perfumes
              </Link>

              <Link
                href="/products?type=FASHION"
                className="hover:text-yellow-500 transition"
              >
                Fashion
              </Link>

              <Link
                href="/wishlist"
                className="hover:text-yellow-500 transition"
              >
                Wishlist
              </Link>

              <Link
                href="/cart"
                className="hover:text-yellow-500 transition"
              >
                Cart
              </Link>

            </div>
          </div>

          {/* CUSTOMER CARE */}
          <div>
            <h3 className="text-yellow-500 text-sm tracking-[0.2em]">
              CUSTOMER CARE
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">

              <Link
                href="/orders"
                className="hover:text-yellow-500 transition"
              >
                Track Order
              </Link>

              <Link
                href="/shipping"
                className="hover:text-yellow-500 transition"
              >
                Shipping & Delivery
              </Link>

              <Link
                href="/returns"
                className="hover:text-yellow-500 transition"
              >
                Returns & Exchange
              </Link>

              <Link
                href="/faq"
                className="hover:text-yellow-500 transition"
              >
                FAQ
              </Link>

              <Link
                href="/size-guide"
                className="hover:text-yellow-500 transition"
              >
                Size Guide
              </Link>

              <Link
                href="/contact"
                className="hover:text-yellow-500 transition"
              >
                Contact Us
              </Link>

            </div>
          </div>

          {/* INFORMATION */}
          <div>
            <h3 className="text-yellow-500 text-sm tracking-[0.2em]">
              INFORMATION
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm">

              <Link
                href="/about"
                className="hover:text-yellow-500 transition"
              >
                About Us
              </Link>

              <Link
                href="/privacy"
                className="hover:text-yellow-500 transition"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="hover:text-yellow-500 transition"
              >
                Terms & Conditions
              </Link>

             <a
  href="mailto:salesscenthaven@gmail.com"
  className="hover:text-yellow-500 transition"
>
  Email Support
</a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-400 transition"
              >
                WhatsApp Support
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition"
              >
                Instagram
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
              >
                Facebook
              </a>

            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div
          className="
            border-t
            border-white/10
            mt-12
            pt-7
            flex
            flex-col
            sm:flex-row
            justify-between
            items-center
            gap-4
            text-xs
            text-gray-600
          "
        >

          <p>
            © {new Date().getFullYear()} SCENT HAVEN.
            All rights reserved.
          </p>

          <div className="flex gap-5">

            <Link
              href="/privacy"
              className="hover:text-yellow-500 transition"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              className="hover:text-yellow-500 transition"
            >
              Terms
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
}