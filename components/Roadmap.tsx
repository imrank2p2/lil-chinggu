"use client";

import { motion } from "framer-motion";

const roadmap = [
  "Launch Collection",
  "Community Growth",
  "Marketplace Expansion",
  "Holder Utilities"
];

export default function Roadmap() {
  return (
    <section
      id="roadmap"
      className="py-28 px-6"
    >
      <div className="mx-auto max-w-5xl">

        <h2 className="mb-16 text-center text-5xl font-black">
          Roadmap
        </h2>

        <div className="space-y-8">

          {roadmap.map((step, index) => (

            <motion.div
              key={step}
              initial={{ opacity:0, x:-40 }}
              whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }}
              transition={{ delay:index*.15 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-8"
            >

              <div className="flex items-center gap-5">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 font-bold">
                  {index + 1}
                </div>

                <h3 className="text-2xl font-bold">
                  {step}
                </h3>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}