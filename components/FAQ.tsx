"use client";

const faq = [
  {
    q: "What is LiL CHINGGU?",
    a: "A collection of 5900 handcrafted NFTs."
  },
  {
    q: "Which chain?",
    a: "Robinhood Chain."
  },
  {
    q: "How many NFTs?",
    a: "5900 unique characters."
  }
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="py-28 px-6"
    >
      <div className="mx-auto max-w-4xl">

        <h2 className="mb-12 text-center text-5xl font-black">
          FAQ
        </h2>

        <div className="space-y-5">

          {faq.map((item) => (

            <div
              key={item.q}
              className="rounded-2xl border border-white/10 bg-white/5 p-8"
            >
              <h3 className="text-xl font-bold">
                {item.q}
              </h3>

              <p className="mt-3 text-white/70">
                {item.a}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}