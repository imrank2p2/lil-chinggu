"use client";

import Image from "next/image";



export default function Navbar() {
  return (

    
    <header className="fixed top-0 left-0 right-0 z-50">

      <div className="mx-auto mt-5 flex h-16 w-[88%] max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 backdrop-blur-xl">

        <div className="flex items-center gap-3">

          <Image
            src="/logo.png"
            alt="logo"
            width={52}
            height={52}
          />

          <span className="font-bold text-xl">
            LiL CHINGGU
          </span>

        </div>

        <nav className="hidden gap-8 text-white/70 md:flex">

          <a href="#about">About</a>

          <a href="#gallery">Gallery</a>

          <a href="#roadmap">Roadmap</a>

          <a href="#faq">FAQ</a>

        </nav>

        <div className="flex gap-3">

          <a
            href="https://x.com/ChingguNFT"
            target="_blank"
            className="rounded-full border border-white/10 px-5 py-2 hover:bg-white/10"
          >
            X
          </a>

          <a
            href="https://robinhoodchain.blockscout.com/"
            target="_blank"
            className="rounded-full bg-violet-600 px-5 py-2 font-semibold hover:bg-violet-500"
          >
            Explorer
          </a>

       

        </div>

      </div>

    </header>
  );
}