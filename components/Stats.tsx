"use client";

import { motion } from "framer-motion";

const stats = [
  {
    title: "Supply",
    value: "5900"
  },
  {
    title: "Chain",
    value: "Robinhood"
  },
  {
    title: "Traits",
    value: "100+"
  },
  {
    title: "Collection",
    value: "1"
  }
];

export default function Stats() {
  return (

    <section className="py-20 px-6">

      <div className="mx-auto max-w-6xl grid md:grid-cols-4 gap-6">

        {stats.map((item) => (

          <motion.div
            key={item.title}
            initial={{ opacity:0, y:40 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            transition={{ duration:.5 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >

            <h3 className="text-5xl font-black text-violet-400">
              {item.value}
            </h3>

            <p className="mt-3 text-white/70">
              {item.title}
            </p>

          </motion.div>

        ))}

      </div>

    </section>

  );
}