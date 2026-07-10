import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">

        <div className="flex items-center gap-3">

          <Image
            src="/logo.png"
            alt="logo"
            width={40}
            height={40}
          />

          <span className="font-bold">
            LiL CHINGGU
          </span>

        </div>

        <div className="flex gap-6">

          <a
            href="https://x.com/ChingguNFT"
            target="_blank"
          >
            X
          </a>

          <a
            href="https://robinhoodchain.blockscout.com/"
            target="_blank"
          >
            Explorer
          </a>

        </div>

        <p className="text-white/50">
          © 2026 LiL CHINGGU
        </p>

      </div>

    </footer>
  );
}