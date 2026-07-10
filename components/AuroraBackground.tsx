"use client";

export default function AuroraBackground() {
  return (
    <>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[180px]" />

      <div className="pointer-events-none absolute left-10 top-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-10 h-96 w-96 rounded-full bg-fuchsia-600/15 blur-[180px]" />
    </>
  );
}