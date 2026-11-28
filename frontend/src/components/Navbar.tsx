'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);

  const itemCount =
    cart?.items?.reduce(
      (sum, item) => sum + item.quantity,
      0
    ) || 0;

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navLink =
    'flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-gray-200 hover:bg-gold-500/10 hover:text-gold-500 transition-all duration-200';

  return (
    <>
      {/* =====================================================
          MOBILE TOP NAVBAR
          Fixed below announcement bar
      ====================================================== */}

      <header
        className="
          lg:hidden
          fixed
          top-9
          sm:top-10
          left-0
          right-0
          z-[105]
          w-full
          bg-black/95
          backdrop-blur-xl
          border-b
          border-gold-900/30
        "
      >
        <div
          className="
            h-16
            px-4
            flex
            items-center
            justify-between
          "
        >

          {/* =================================================
              MENU BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="
              text-gold-500
              text-2xl
              w-10
              h-10
              flex
              items-center
              justify-center
              rounded-full
              hover:bg-gold-500/10
              transition
            "
            aria-label="Open menu"
          >
            ☰
          </button>


          {/* =================================================
              MOBILE LOGO
          ================================================== */}

          <Link
            href="/"
            className="
              flex
              items-center
              justify-center
            "
            aria-label="Scent Heaven Home"
          >
            <div
              className="
                relative
                h-14
                w-14
                overflow-hidden
                rounded-full
                bg-white
                flex
                items-center
                justify-center
              "
            >
              <Image
                src="/logo.jpeg"
                alt="Scent Heaven"
                width={120}
                height={120}
                priority
                className="
                  h-full
                  w-full
                  object-cover
                "
              />
            </div>
          </Link>


          {/* =================================================
              CART BUTTON
          ================================================== */}

          <Link
            href="/cart"
            className="
              relative
              text-gold-500
              text-xl
              w-10
              h-10
              flex
              items-center
              justify-center
            "
            aria-label="Shopping cart"
          >
            🛒

            {itemCount > 0 && (
              <span
                className="
                  absolute
                  top-0
                  right-0
                  bg-gold-500
                  text-black
                  text-[10px]
                  font-bold
                  rounded-full
                  w-4
                  h-4
                  flex
                  items-center
                  justify-center
                "
              >
                {itemCount}
              </span>
            )}
          </Link>

        </div>
      </header>


      {/* =====================================================
          MOBILE MENU OVERLAY
      ====================================================== */}

      {menuOpen && (
        <div
          className="
            lg:hidden
            fixed
            inset-0
            z-[110]
            bg-black/70
            backdrop-blur-sm
          "
          onClick={closeMenu}
        />
      )}


      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <aside
        className={`
          fixed
          top-0
          left-0
          bottom-0
          z-[120]

          w-64
          min-w-64

          bg-black

          border-r
          border-gold-900/30

          shadow-2xl

          transition-transform
          duration-300
          ease-in-out

          lg:translate-x-0

          ${
            menuOpen
              ? 'translate-x-0'
              : '-translate-x-full'
          }
        `}
      >
        <div
          className="
            h-full
            w-full
            flex
            flex-col
          "
        >

          {/* =================================================
              BRAND
          ================================================== */}

          <div
            className="
              relative
              px-6
              py-5
              border-b
              border-gold-900/30
              flex-shrink-0
            "
          >

            {/* Logo */}

            <Link
              href="/"
              onClick={closeMenu}
              className="
                flex
                flex-col
                items-center
                justify-center
                w-full
              "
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
                  priority
                  className="
                    w-full
                    h-full
                    object-cover
                  "
                />
              </div>
            </Link>


            {/* Mobile Close */}

            <button
              type="button"
              onClick={closeMenu}
              className="
                lg:hidden
                absolute
                top-5
                right-4
                text-gray-400
                hover:text-gold-500
                text-xl
              "
              aria-label="Close menu"
            >
              ✕
            </button>

          </div>


          {/* =================================================
              NAVIGATION
          ================================================== */}

          <nav
            className="
              flex-1
              overflow-y-auto
              px-4
              py-6
            "
          >

            {/* =================================================
                SHOP
            ================================================== */}

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-gray-500
                px-4
                mb-3
              "
            >
              Shop
            </p>


            <Link
              href="/"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                ⌂
              </span>

              <span>
                Home
              </span>
            </Link>


            <Link
              href="/products"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                ◈
              </span>

              <span>
                All Products
              </span>
            </Link>


            <Link
              href="/products?type=PERFUME"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                ✦
              </span>

              <span>
                Perfumes
              </span>
            </Link>


            <Link
              href="/products?type=FASHION"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                ◇
              </span>

              <span>
                Men&apos;s Suit Unstitched
              </span>
            </Link>


            <div
              className="
                my-5
                border-t
                border-gold-900/20
              "
            />


            {/* =================================================
                ACCOUNT
            ================================================== */}

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-gray-500
                px-4
                mb-3
              "
            >
              Your Account
            </p>


            <Link
              href="/wishlist"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                ♡
              </span>

              <span>
                Wishlist
              </span>
            </Link>


            <Link
              href="/cart"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                🛒
              </span>

              <span className="flex-1">
                Cart
              </span>

              {itemCount > 0 && (
                <span
                  className="
                    bg-gold-500
                    text-black
                    text-[10px]
                    font-bold
                    rounded-full
                    w-5
                    h-5
                    flex
                    items-center
                    justify-center
                  "
                >
                  {itemCount}
                </span>
              )}
            </Link>


            {user && (
              <Link
                href="/orders"
                onClick={closeMenu}
                className={navLink}
              >
                <span className="w-5 text-center">
                  ▣
                </span>

                <span>
                  My Orders
                </span>
              </Link>
            )}


            <div
              className="
                my-5
                border-t
                border-gold-900/20
              "
            />


            {/* =================================================
                INFORMATION
            ================================================== */}

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-gray-500
                px-4
                mb-3
              "
            >
              Information
            </p>


            <Link
              href="/about"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                ⓘ
              </span>

              <span>
                About Us
              </span>
            </Link>


            <Link
              href="/contact"
              onClick={closeMenu}
              className={navLink}
            >
              <span className="w-5 text-center">
                ✉
              </span>

              <span>
                Contact Us
              </span>
            </Link>


            {/* =================================================
                ADMIN
            ================================================== */}

            {user?.role === 'ADMIN' && (
              <>
                <div
                  className="
                    my-5
                    border-t
                    border-gold-900/20
                  "
                />

                <p
                  className="
                    text-[10px]
                    uppercase
                    tracking-[0.25em]
                    text-gray-500
                    px-4
                    mb-3
                  "
                >
                  Administration
                </p>


                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className={`${navLink} text-gold-500`}
                >
                  <span className="w-5 text-center">
                    ⚙
                  </span>

                  <span>
                    Admin Dashboard
                  </span>
                </Link>
              </>
            )}

          </nav>


          {/* =================================================
              BOTTOM USER AREA
          ================================================== */}

          <div
            className="
              flex-shrink-0
              border-t
              border-gold-900/30
              p-4
              bg-black
            "
          >

            {user ? (
              <div className="space-y-3">

                <div className="px-4 py-2">

                  <p
                    className="
                      text-sm
                      text-white
                      truncate
                    "
                  >
                    {user.name || user.email}
                  </p>

                  <p
                    className="
                      text-xs
                      text-gray-500
                      mt-1
                    "
                  >
                    {user.role === 'ADMIN'
                      ? 'Administrator'
                      : 'Customer'}
                  </p>

                </div>


                <button
                  type="button"
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="
                    w-full
                    text-left
                    px-4
                    py-3
                    rounded-lg
                    text-red-400
                    hover:bg-red-500/10
                    transition
                  "
                >
                  ↪ Logout
                </button>

              </div>
            ) : (
              <div className="space-y-2">

                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="
                    block
                    w-full
                    text-center
                    px-4
                    py-3
                    rounded-lg
                    border
                    border-gold-500/40
                    hover:bg-gold-500/10
                    hover:text-gold-500
                    transition
                  "
                >
                  Login
                </Link>


                <Link
                  href="/register"
                  onClick={closeMenu}
                  className="
                    btn-gold
                    block
                    text-center
                  "
                >
                  Create Account
                </Link>

              </div>
            )}

          </div>

        </div>
      </aside>


      {/* =====================================================
          MOBILE CONTENT SPACING

          Announcement bar = 36px / 40px
          Navbar          = 64px

          Total:
          Mobile         = 100px
          Small screens  = 104px
      ====================================================== */}

      <div
        className="
          lg:hidden
          h-[100px]
          sm:h-[104px]
        "
      />

    </>
  );
}