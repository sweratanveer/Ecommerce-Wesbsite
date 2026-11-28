"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import api from "@/lib/api";

const WHATSAPP_NUMBER = "923281292023";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await api.post("/contact", form);

      setSuccess(
        "Thank you! Your message has been sent successfully."
      );

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error(err);

      setError(
        "Unable to send your message right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hello SCENT HAVEN, I need help regarding your products."
      )}`,
      "_blank"
    );
  };

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative px-6 pt-16 sm:pt-24 pb-14 text-center">
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2
          w-[450px] h-[250px] bg-yellow-500/10
          blur-[120px] rounded-full pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <p
            className="text-yellow-500 text-xs sm:text-sm
            tracking-[0.4em] mb-5"
          >
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl">
            Contact <span className="text-yellow-500">Us</span>
          </h1>

          <p
            className="max-w-2xl mx-auto mt-6 text-gray-400
            leading-8"
          >
            Have a question about our perfumes, fashion products or your
            order? Our team is always happy to help.
          </p>
        </motion.div>
      </section>

      {/* CONTENT */}
      <section className="px-6 sm:px-10 lg:px-16 pb-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-8">

          {/* LEFT */}
          <div className="space-y-5">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10
              bg-white/[0.025] p-7 sm:p-8"
            >
              <span className="text-yellow-500 text-2xl">✦</span>

              <h2 className="text-2xl font-semibold mt-4">
                Get in Touch
              </h2>

              <p className="text-gray-500 mt-3 leading-7">
                Our team is here to help you with your shopping experience,
                products and orders.
              </p>
            </motion.div>

            {/* EMAIL */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl border border-white/10
              bg-white/[0.025] p-7"
            >
              <p className="text-yellow-500 text-sm tracking-widest">
                EMAIL
              </p>

              <a
                href="mailto:sales@scenthaven.pk"
                className="block mt-3 text-gray-300
                hover:text-yellow-500 transition"
              >
                sales@scenthaven.pk
              </a>
            </motion.div>

            {/* WHATSAPP */}
            <motion.button
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
              onClick={openWhatsApp}
              className="w-full text-left rounded-3xl
              border border-white/10 bg-white/[0.025]
              p-7 hover:border-green-500/40
              transition-all duration-300"
            >
              <p className="text-green-400 text-sm tracking-widest">
                WHATSAPP
              </p>

              <p className="mt-3 text-gray-300">
                Chat with our customer support team
              </p>

              <span className="inline-block mt-4 text-sm text-green-400">
                Start WhatsApp Chat →
              </span>
            </motion.button>

            {/* INSTAGRAM */}
            <motion.a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -5 }}
              className="block rounded-3xl border border-white/10
              bg-white/[0.025] p-7
              hover:border-pink-500/40
              transition-all duration-300"
            >
              <p className="text-pink-400 text-sm tracking-widest">
                INSTAGRAM
              </p>

              <p className="mt-3 text-gray-300">
                Follow SCENT HAVEN for latest arrivals and offers.
              </p>

              <span className="inline-block mt-4 text-sm text-pink-400">
                Visit Instagram →
              </span>
            </motion.a>

            {/* FACEBOOK */}
            <motion.a
              href="https://www.facebook.com/profile.php?id=61590228977617"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ y: -5 }}
              className="block rounded-3xl border border-white/10
              bg-white/[0.025] p-7
              hover:border-blue-500/40
              transition-all duration-300"
            >
              <p className="text-blue-400 text-sm tracking-widest">
                FACEBOOK
              </p>

              <p className="mt-3 text-gray-300">
                Follow SCENT HAVEN for latest updates and offers.
              </p>

              <span className="inline-block mt-4 text-sm text-blue-400">
                Visit Facebook →
              </span>
            </motion.a>

          </div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10
            bg-white/[0.025] p-7 sm:p-10"
          >
            <p className="text-yellow-500 text-sm tracking-widest">
              SEND A MESSAGE
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl mt-3">
              Let&apos;s Talk
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >

              {/* NAME */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Name
                </label>

                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10
                  bg-black px-4 py-3.5 text-white
                  placeholder:text-gray-600
                  outline-none focus:border-yellow-500
                  transition"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Email
                </label>

                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10
                  bg-black px-4 py-3.5 text-white
                  placeholder:text-gray-600
                  outline-none focus:border-yellow-500
                  transition"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Message
                </label>

                <textarea
                  required
                  rows={7}
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-white/10
                  bg-black px-4 py-3.5 text-white
                  placeholder:text-gray-600
                  outline-none focus:border-yellow-500
                  transition resize-none"
                />
              </div>

              {/* SUCCESS */}
              {success && (
                <div
                  className="rounded-xl border border-green-500/20
                  bg-green-500/10 text-green-400 px-4 py-3 text-sm"
                >
                  {success}
                </div>
              )}

              {/* ERROR */}
              {error && (
                <div
                  className="rounded-xl border border-red-500/20
                  bg-red-500/10 text-red-400 px-4 py-3 text-sm"
                >
                  {error}
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-yellow-500
                text-black py-3.5 font-semibold
                hover:bg-yellow-400
                disabled:opacity-50
                transition-all duration-300
                hover:-translate-y-1"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>
          </motion.div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-gray-500">
            Looking for something special?
          </p>

          <Link
            href="/products"
            className="inline-block mt-4 text-yellow-500
            hover:text-yellow-400 transition"
          >
            Explore our collection →
          </Link>

        </div>
      </section>

    </main>
  );
}