'use client';

import { motion } from 'framer-motion';

export default function ClosingVideoBanner() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 sm:mb-10"
        >
          <p className="text-gold-500 text-[10px] sm:text-xs tracking-[0.3em] uppercase mb-3">
            Discover The Experience
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-charcoal-50">
            Experience{' '}
            <span className="gold-gradient-text">
              SCENT HAVEN
            </span>
          </h2>

          <p className="text-charcoal-300 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-7">
            Discover our world of premium fragrances and timeless fashion.
          </p>
        </motion.div>


        {/* Two Videos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">

          {/* Video 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-gold-500/20
              bg-charcoal-900
              group
              aspect-[16/10]
            "
          >
            <video
              src="/videos/video1.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            {/* Overlay */}
            <div className="
              absolute
              inset-0
              bg-black/20
              pointer-events-none
            " />

            {/* Video Label */}
            <div className="
              absolute
              bottom-0
              left-0
              right-0
              p-5
              sm:p-6
              bg-gradient-to-t
              from-black/80
              to-transparent
              pointer-events-none
            ">
              <p className="text-gold-500 text-[10px] tracking-[0.3em] uppercase mb-1">
                Signature
              </p>

              <h3 className="text-white font-serif text-lg sm:text-xl">
                Fragrance Collection
              </h3>
            </div>
          </motion.div>


          {/* Video 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-gold-500/20
              bg-charcoal-900
              group
              aspect-[16/10]
            "
          >
            <video
              src="/videos/video2.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            {/* Overlay */}
            <div className="
              absolute
              inset-0
              bg-black/20
              pointer-events-none
            " />

            {/* Video Label */}
            <div className="
              absolute
              bottom-0
              left-0
              right-0
              p-5
              sm:p-6
              bg-gradient-to-t
              from-black/80
              to-transparent
              pointer-events-none
            ">
              <p className="text-gold-500 text-[10px] tracking-[0.3em] uppercase mb-1">
                Modern Elegance
              </p>

              <h3 className="text-white font-serif text-lg sm:text-xl">
                Fashion Collection
              </h3>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}