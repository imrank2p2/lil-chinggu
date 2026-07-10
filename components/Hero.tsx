"use client";

import { motion } from "framer-motion";
import FloatingNFTs from "./FloatingNFTs";
import AuroraBackground from "./AuroraBackground";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <AuroraBackground />

      <FloatingNFTs />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,.18),transparent_60%)]" />

      <div className="relative z-20 mx-auto max-w-5xl px-6 pt-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-black md:text-8xl"
        >
          LiL CHINGGU
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-white/70 md:text-2xl"
        >
          5900 handcrafted NFTs living on Robinhood Chain.
          Pixel characters built for collectors and the community.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-5"
        >
          <a
            href="#gallery"
            className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(124,58,237,.5)]"
          >
            Explore Collection
          </a>

          <a
            href="https://robinhoodchain.blockscout.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-8 py-4 transition-all duration-300 hover:scale-105 hover:border-violet-500 hover:bg-violet-500/10"
          >
            View Explorer
          </a>
        </motion.div>
      </div>
    </section>
  );
}