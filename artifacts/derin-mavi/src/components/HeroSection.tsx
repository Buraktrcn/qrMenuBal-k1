import { Anchor } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative w-full h-[45vh] min-h-[350px] overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Looping ocean video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/okyanus.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Fade out at the bottom into page background */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />

      <div className="relative z-20 px-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <Anchor className="w-8 h-8 text-white/90 mb-2" strokeWidth={1.5} />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white tracking-wide leading-tight drop-shadow-lg">
            Derin Mavi Balıkçısı
          </h1>
          <div className="w-16 h-[1px] bg-white/50 my-2" />
          <p className="text-lg md:text-xl text-white/85 font-light tracking-wide drop-shadow">
            Denizden sofranıza taptaze lezzetler
          </p>
        </motion.div>
      </div>
    </section>
  );
}
