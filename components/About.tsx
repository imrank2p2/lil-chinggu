"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6"
    >
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >

          <p className="text-violet-400 font-semibold mb-3">
            ABOUT
          </p>

          <h2 className="text-4xl font-black mb-6">
            Meet LiL CHINGGU
          </h2>

          <p className="text-white/70 text-lg leading-8">
            LiL CHINGGU is a collection of 5900 handcrafted NFTs
            built on Robinhood Chain.

            Every character is generated from carefully designed
            traits while keeping a consistent pixel art style.

            Our goal is to build a fun community around collectible
            digital characters.
          </p>

        </motion.div>

      </div>
    </section>
  );
}