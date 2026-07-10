"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) =>
      setMouse({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      animate={{
        x: mouse.x - 200,
        y: mouse.y - 200,
      }}
      transition={{
        type: "spring",
        damping: 35,
      }}
      className="pointer-events-none fixed z-0 h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[120px]"
    />
  );
}