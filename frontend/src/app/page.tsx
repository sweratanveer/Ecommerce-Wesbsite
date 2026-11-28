"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { staticProducts } from "@/data/staticProducts";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import ThemeToggle from "@/components/ThemeToggle";

export default function HomePage() {
  const featured = staticProducts
    .filter((product) => product.isFeatured)
    .slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* =====================================================
          THEME TOGGLE
      ====================================================== */}

      <ThemeToggle />

      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24 text-center px-4">
        {/* Background Glow */}

        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_50%_0%,rgba(212,160,23,0.14),transparent_60%)]
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_50%_100%,rgba(212,160,23,0.05),transparent_55%)]
          "
        />

        {/* =====================================================
            HERO CONTENT
        ====================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="relative z-10 max-w-6xl mx-auto"
        >
          {/* SMALL HEADING */}

          <motion.p
            initial={{
              opacity: 0,
              letterSpacing: "0.2em",
            }}
            animate={{
              opacity: 1,
              letterSpacing: "0.4em",
            }}
            transition={{
              duration: 1,
              delay: 0.1,
            }}
            className="
              text-gold-500
              text-[10px]
              sm:text-xs
              uppercase
              mb-5
            "
          >
            Premium Fragrance & Fashion
          </motion.p>

          {/* SCENT HAVEN */}

          <motion.h1
            initial={{
              opacity: 0,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-serif
              tracking-[0.08em]
              text-charcoal-50
              mb-5
            "
          >
            SCENT <span className="gold-gradient-text">HAVEN</span>
          </motion.h1>

          {/* DESCRIPTION */}

          <motion.p
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            className="
              text-charcoal-300
              text-sm
              sm:text-base
              md:text-lg
              max-w-2xl
              mx-auto
              leading-7
              sm:leading-8
              mb-9
            "
          >
            Discover premium fragrances and timeless fashion, carefully curated
            for those who appreciate elegance, individuality and lasting
            impressions.
          </motion.p>

          {/* =====================================================
              VIDEO SHOWCASE
          ====================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-5
              sm:gap-6
              max-w-6xl
              mx-auto
              mb-9
            "
          >
            {/* PERFUME VIDEO */}

            <div
              className="
                relative
                w-full
                aspect-[4/3]
                overflow-hidden
                rounded-2xl
                border
                border-gold-500/20
                bg-black
                shadow-[0_15px_50px_rgba(0,0,0,0.35)]
              "
            >
              {/* Blurred Background */}

              <video
                src="/videos/video1.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                  scale-110
                  blur-2xl
                  opacity-40
                "
              />

              {/* Overlay */}

              <div
                className="
                  absolute
                  inset-0
                  bg-black/15
                  z-10
                  pointer-events-none
                "
              />

              {/* Original Video */}

              <video
                src="/videos/video1.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="
                  absolute
                  inset-0
                  z-20
                  w-full
                  h-full
                  object-contain
                "
              />
            </div>

            {/* FASHION VIDEO */}

            <div
              className="
                relative
                w-full
                aspect-[4/3]
                overflow-hidden
                rounded-2xl
                border
                border-gold-500/20
                bg-black
                shadow-[0_15px_50px_rgba(0,0,0,0.35)]
              "
            >
              {/* Blurred Background */}

              <video
                src="/videos/video2.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                  scale-110
                  blur-2xl
                  opacity-40
                "
              />

              {/* Overlay */}

              <div
                className="
                  absolute
                  inset-0
                  bg-black/15
                  z-10
                  pointer-events-none
                "
              />

              {/* Original Video */}

              <video
                src="/videos/video2.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="
                  absolute
                  inset-0
                  z-20
                  w-full
                  h-full
                  object-contain
                "
              />
            </div>
          </motion.div>

          {/* =====================================================
              BUTTONS
          ====================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.5,
            }}
            className="
              flex
              flex-col
              sm:flex-row
              gap-3
              sm:gap-4
              justify-center
            "
          >
            {/* Shop Now */}

            <Link
              href="/products"
              className="
                inline-flex
                items-center
                justify-center
                px-8
                py-3.5
                rounded-full
                bg-gold-500
                text-black
                font-medium
                text-sm
                hover:bg-gold-400
                hover:scale-105
                transition-all
                duration-300
                shadow-[0_0_30px_rgba(212,160,23,0.25)]
              "
            >
              Shop Now
            </Link>

            {/* Explore Perfumes */}

            <Link
              href="/products?type=PERFUME"
              className="
                inline-flex
                items-center
                justify-center
                px-8
                py-3.5
                rounded-full
                border
                border-gold-500
                text-gold-500
                font-medium
                text-sm
                hover:bg-gold-500
                hover:text-black
                hover:scale-105
                transition-all
                duration-300
              "
            >
              Explore Perfumes
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* =====================================================
          FEATURED PRODUCTS
      ====================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <Reveal>
          <div className="flex items-center justify-between mb-7 sm:mb-9">
            <div>
              <p
                className="
                  text-gold-500
                  text-[10px]
                  sm:text-xs
                  tracking-[0.3em]
                  uppercase
                  mb-2
                "
              >
                Curated Collection
              </p>

              <h2
                className="
                  text-xl
                  sm:text-2xl
                  md:text-3xl
                  font-serif
                  text-charcoal-50
                "
              >
                Featured{" "}
                <span className="gold-gradient-text">
                  Products
                </span>
              </h2>
            </div>

            <Link
              href="/products"
              className="
                text-gold-500
                text-xs
                sm:text-sm
                hover:text-gold-400
                transition
              "
            >
              View All →
            </Link>
          </div>
        </Reveal>

        {/* FEATURED PRODUCT GRID */}

        {featured.length > 0 ? (
          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-3
              lg:grid-cols-4
              gap-4
              sm:gap-6
            "
          >
            {featured.map((product, index) => (
              <Reveal
                key={product.id}
                delay={index * 0.06}
              >
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p
            className="
              text-charcoal-400
              text-center
              py-10
              text-sm
            "
          >
            Featured products will appear here soon.
          </p>
        )}
      </section>

      {/* =====================================================
          CATEGORY SECTIONS
      ====================================================== */}

      <section
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          pb-16
          sm:pb-24
          grid
          sm:grid-cols-2
          gap-5
          sm:gap-6
        "
      >
        {/* PERFUMES */}

        <Reveal>
          <Link
            href="/products?type=PERFUME"
            className="
              relative
              overflow-hidden
              block
              group
              rounded-2xl
              border
              border-gold-500/20
              bg-charcoal-900
              transition-all
              duration-500
              hover:border-gold-500/50
              hover:-translate-y-1
            "
          >
            {/* PERFUME BANNER */}

            <div
              className="
                relative
                w-full
                aspect-[16/9]
                overflow-hidden
                bg-white
              "
            >
              <Image
                src="/perfume-banner.jpeg"
                alt="Scent Heaven Premium Perfumes"
                fill
                sizes="
                  (max-width: 640px) 100vw,
                  (max-width: 1024px) 50vw,
                  50vw
                "
                className="
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />
            </div>

            {/* PERFUME CONTENT */}

            <div className="relative z-10 p-8 sm:p-10 text-center">
              <div
                className="
                  absolute
                  inset-0
                  bg-[radial-gradient(circle_at_center,rgba(212,160,23,0.12),transparent_65%)]
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-500
                  pointer-events-none
                "
              />

              <div className="relative z-10">
                <p
                  className="
                    text-gold-500
                    text-[10px]
                    tracking-[0.3em]
                    uppercase
                    mb-3
                  "
                >
                  Signature Collection
                </p>

                <h3
                  className="
                    text-xl
                    sm:text-2xl
                    font-serif
                    text-gold-500
                  "
                >
                  Perfumes & Fragrances
                </h3>

                <p
                  className="
                    text-charcoal-300
                    text-xs
                    sm:text-sm
                    mt-3
                  "
                >
                  Explore our signature scents
                </p>

                <span
                  className="
                    inline-block
                    mt-6
                    text-xs
                    text-gold-500
                    group-hover:translate-x-2
                    transition-transform
                  "
                >
                  Explore Collection →
                </span>
              </div>
            </div>
          </Link>
        </Reveal>

        {/* MEN'S FASHION */}

        <Reveal delay={0.1}>
          <Link
            href="/products?type=FASHION"
            className="
              relative
              overflow-hidden
              block
              group
              rounded-2xl
              border
              border-gold-500/20
              bg-charcoal-900
              transition-all
              duration-500
              hover:border-gold-500/50
              hover:-translate-y-1
            "
          >
            {/* MENSWEAR BANNER */}

            <div
              className="
                relative
                w-full
                aspect-[16/9]
                overflow-hidden
                bg-white
              "
            >
              <Image
                src="/menswear-banner.jpeg"
                alt="CrystaliC Menswear by Scent Heaven"
                fill
                sizes="
                  (max-width: 640px) 100vw,
                  (max-width: 1024px) 50vw,
                  50vw
                "
                className="
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />
            </div>

            {/* FASHION CONTENT */}

            <div className="relative z-10 p-8 sm:p-10 text-center">
              <div
                className="
                  absolute
                  inset-0
                  bg-[radial-gradient(circle_at_center,rgba(212,160,23,0.12),transparent_65%)]
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-500
                  pointer-events-none
                "
              />

              <div className="relative z-10">
                <p
                  className="
                    text-gold-500
                    text-[10px]
                    tracking-[0.3em]
                    uppercase
                    mb-3
                  "
                >
                  Modern Elegance
                </p>

                <h3
                  className="
                    text-xl
                    sm:text-2xl
                    font-serif
                    text-gold-500
                  "
                >
                  Fashion Collection
                </h3>

                <p
                  className="
                    text-charcoal-300
                    text-xs
                    sm:text-sm
                    mt-3
                  "
                >
                  Elegant styles for every occasion
                </p>

                <span
                  className="
                    inline-block
                    mt-6
                    text-xs
                    text-gold-500
                    group-hover:translate-x-2
                    transition-transform
                  "
                >
                  Explore Collection →
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}