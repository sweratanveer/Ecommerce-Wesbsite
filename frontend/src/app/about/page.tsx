'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const features = [
  {
    icon: '✦',
    title: 'Premium Quality',
    text: 'Carefully selected fragrances and fashion pieces designed for customers who appreciate quality.',
  },
  {
    icon: '♡',
    title: 'Customer First',
    text: 'We focus on creating a simple, smooth and enjoyable shopping experience.',
  },
  {
    icon: '◈',
    title: 'Elegant Style',
    text: 'Our products combine timeless elegance with modern fashion and fragrance trends.',
  },
  {
    icon: '✓',
    title: 'Reliable Service',
    text: 'From product selection to order delivery, we aim to provide dependable service.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative px-6 sm:px-10 lg:px-16 pt-16 sm:pt-24 pb-20">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-yellow-500/10 blur-[120px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto text-center"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.55em' }}
            transition={{ duration: 1 }}
            className="text-yellow-500 text-xs sm:text-sm font-medium mb-5"
          >
            SCENT HAVEN
          </motion.p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-tight">
            Elegance in
            <span className="block text-yellow-500">
              Every Scent
            </span>
          </h1>

          <p className="mt-7 max-w-3xl mx-auto text-gray-400 text-base sm:text-lg leading-8">
            SCENT HAVEN is a modern ecommerce brand offering premium
            perfumes and elegant fashion products for people who value
            quality, style and individuality.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/products"
              className="px-7 py-3 rounded-full bg-yellow-500 text-black font-medium
              hover:bg-yellow-400 transition-all duration-300 hover:-translate-y-1
              shadow-lg shadow-yellow-500/10"
            >
              Explore Collection
            </Link>

            <Link
              href="/contact"
              className="px-7 py-3 rounded-full border border-yellow-500/40
              text-yellow-500 hover:bg-yellow-500 hover:text-black
              transition-all duration-300 hover:-translate-y-1"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

      {/* MISSION / VISION */}
      <section className="px-6 sm:px-10 lg:px-16 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group rounded-3xl border border-white/10 bg-white/[0.025]
            p-8 sm:p-10 hover:border-yellow-500/40 transition-all duration-500
            hover:-translate-y-2"
          >
            <span className="text-yellow-500 text-3xl">✦</span>

            <h2 className="font-serif text-3xl mt-5 mb-5">
              Our Mission
            </h2>

            <p className="text-gray-400 leading-8">
              Our mission is to make premium fragrances and fashion
              accessible while providing a smooth, elegant and enjoyable
              online shopping experience.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group rounded-3xl border border-white/10 bg-white/[0.025]
            p-8 sm:p-10 hover:border-yellow-500/40 transition-all duration-500
            hover:-translate-y-2"
          >
            <span className="text-yellow-500 text-3xl">◇</span>

            <h2 className="font-serif text-3xl mt-5 mb-5">
              Our Vision
            </h2>

            <p className="text-gray-400 leading-8">
              Our vision is to become a trusted fashion and fragrance
              destination in Pakistan and beyond by combining quality,
              creativity and exceptional customer service.
            </p>
          </motion.div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 sm:px-10 lg:px-16 py-20">
        <div className="max-w-6xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-yellow-500 text-sm tracking-[0.35em] uppercase mb-4">
              Why SCENT HAVEN
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl">
              Why Choose Us?
            </h2>

            <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
              Everything we do is designed around quality, elegance and
              customer satisfaction.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="rounded-3xl border border-white/10
                bg-white/[0.02] p-7 text-center
                hover:border-yellow-500/40
                hover:bg-yellow-500/[0.03]
                transition-colors duration-500"
              >
                <div className="w-14 h-14 mx-auto rounded-full
                border border-yellow-500/30 flex items-center
                justify-center text-yellow-500 text-2xl">
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm text-gray-500 leading-7">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-[2rem]
          border border-yellow-500/20
          bg-gradient-to-br from-yellow-500/[0.08] to-transparent
          p-10 sm:p-16 text-center"
        >
          <h2 className="font-serif text-3xl sm:text-5xl">
            Find Something That Feels Like You
          </h2>

          <p className="mt-5 text-gray-400 max-w-2xl mx-auto leading-7">
            Explore our fragrance and fashion collections and discover
            products selected to complement your personality and style.
          </p>

          <Link
            href="/products"
            className="inline-flex mt-8 px-8 py-3 rounded-full
            bg-yellow-500 text-black font-medium
            hover:bg-yellow-400 transition-all duration-300
            hover:-translate-y-1"
          >
            Shop Now
          </Link>
        </motion.div>
      </section>

    </main>
  );
}