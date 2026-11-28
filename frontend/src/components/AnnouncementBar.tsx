'use client';

import { motion } from 'framer-motion';

export default function AnnouncementBar() {
  return (
    <div
      className="
        fixed
        top-0
        left-0
        right-0
        z-[110]
        w-full
        h-9
        sm:h-10
        overflow-hidden
        bg-black
        border-b
        border-gold-500/20
      "
    >
      <div className="relative h-full flex items-center">

        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: ['0%', '-50%'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'linear',
          }}
        >

          {/* First copy */}
          <div className="flex items-center shrink-0">

            <span
              className="
                mx-8
                text-[10px]
                sm:text-xs
                uppercase
                tracking-[0.25em]
                text-gold-500
                font-medium
              "
            >
              ✦ Free Delivery on Orders up to 3000 Rupees
            </span>

            <span className="text-gold-500/50">
              ✦
            </span>

            <span
              className="
                mx-8
                text-[10px]
                sm:text-xs
                uppercase
                tracking-[0.25em]
                text-gold-500
                font-medium
              "
            >
              ✦ Premium Fragrances & Fashion
            </span>

            <span className="text-gold-500/50">
              ✦
            </span>

          </div>


          {/* Duplicate copy */}
          <div className="flex items-center shrink-0">

            <span
              className="
                mx-8
                text-[10px]
                sm:text-xs
                uppercase
                tracking-[0.25em]
                text-gold-500
                font-medium
              "
            >
              ✦ Free Delivery on Orders up to 3000 Rupees
            </span>

            <span className="text-gold-500/50">
              ✦
            </span>

            <span
              className="
                mx-8
                text-[10px]
                sm:text-xs
                uppercase
                tracking-[0.25em]
                text-gold-500
                font-medium
              "
            >
              ✦ Premium Fragrances & Fashion
            </span>

            <span className="text-gold-500/50">
              ✦
            </span>

          </div>

        </motion.div>

      </div>
    </div>
  );
}