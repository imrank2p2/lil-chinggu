"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const nfts = [
  "/nfts/3.png",
  "/nfts/5.png",
  "/nfts/8.png",
  "/nfts/12.png",
  "/nfts/53.png",
  "/nfts/89.png",
  "/nfts/93.png",
  "/nfts/96.png",
  "/nfts/128.png",
  "/nfts/170.png",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-28 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">

          <p className="text-violet-400 font-semibold">
            COLLECTION
          </p>

          <h2 className="mt-3 text-5xl font-black">
            Featured LiL CHINGGU
          </h2>

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">

          {nfts.map((item, index) => (

            <motion.div
              key={item}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.05,
                duration: .45
              }}
              whileHover={{
                y: -12,
                scale: 1.04
              }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:border-violet-500 hover:shadow-[0_0_35px_rgba(124,58,237,.35)]"
            >

              <Image
                src={item}
                alt="NFT"
                width={320}
                height={320}
                className="transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
              />

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}