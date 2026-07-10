"use client";


import Image from "next/image";
import { motion } from "framer-motion";


const nfts = [
  { src: "/nfts/3.png", top: "12%", left: "10%" },
  { src: "/nfts/5.png", top: "20%", right: "8%" },
  { src: "/nfts/8.png", top: "68%", left: "12%" },
  { src: "/nfts/12.png", top: "72%", right: "12%" },
  { src: "/nfts/53.png", top: "8%", left: "42%" },
  { src: "/nfts/89.png", top: "16%", right: "34%" },
  { src: "/nfts/93.png", top: "78%", left: "38%" },
  { src: "/nfts/96.png", top: "80%", right: "38%" },
  { src: "/nfts/128.png", top: "44%", left: "3%" },
  { src: "/nfts/170.png", top: "44%", right: "3%" },
];

export default function FloatingNFTs() {
  return (
    <>
      {nfts.map((nft, index) => (
        <motion.div
          key={index}
          className="absolute hidden lg:block"
          style={nft}
          animate={{
            y: [0, -20, 0],
            rotate: [-4, 4, -4],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 5 + index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src={nft.src}
            alt=""
            width={110}
            height={110}
            className="select-none drop-shadow-[0_0_40px_rgba(124,58,237,.55)] transition duration-300 hover:scale-110"
          />
        </motion.div>
      ))}
    </>
  );
}