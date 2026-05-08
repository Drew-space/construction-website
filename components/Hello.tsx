"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { motion } from "framer-motion";
import { Arrow } from "radix-ui/internal";
import { ArrowUpRight } from "lucide-react";
const Hello = () => {
  return (
    <section className="px-4 md:px-8 py-6">
      {/* Hero card with image background */}
      <div className="relative w-full min-h-[85vh] rounded-3xl overflow-hidden">
        {/* Background image */}
        <Image
          src="https://giliservices.au/wp-content/uploads/2025/06/The-Ultimate-Guide-to-Construction-Site-Establishment-2025-1015x698.jpg"
          alt="Construction site"
          fill
          className="object-cover"
          priority
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12 min-h-[85vh]">
          {/* Top — stars */}
          <div className="flex items-center gap-2">
            <span className="text-amber-400 text-sm">★★★★★</span>
            <span className="text-white/70 text-sm">4900+ &nbsp; 5 Stars</span>
          </div>

          {/* Middle — headline + desc + cta */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div className="flex flex-col gap-5 max-w-2xl">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-6xl font-semibold text-white leading-[1.1]"
              >
                Redefining What&apos;s <br className="hidden md:block" />
                Possible in Construction
              </motion.h1>

              {/* Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-white/65 text-sm md:text-base leading-relaxed max-w-md"
              >
                From concept to completion, our expert team ensures quality,
                safety, and timely delivery for every project.
              </motion.p>

              {/* Button */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <button className="bg-white text-black text-sm font-medium px-7 py-3.5 rounded-full flex items-center gap-2 hover:bg-white/90 transition-colors cursor-pointer w-fit">
                  Get Started <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Bottom-right stats card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-5 flex items-center gap-6 w-fit">
              {/* Happy clients */}
              <div>
                <p className="text-2xl font-semibold text-white">400+</p>
                <p className="text-xs text-white/60 mt-0.5">Happy Clients</p>
              </div>

              <div className="w-px h-10 bg-white/20" />

              {/* Avatar group */}
              <div>
                <p className="text-xs text-white/60 mb-2">
                  Believe in Excellence
                </p>
                <div className="flex items-center">
                  {[1, 2, 3, 4].map((img) => (
                    <Avatar
                      key={img}
                      className="w-8 h-8 border-2 border-white/30 -ml-2 first:ml-0"
                    >
                      <AvatarImage
                        src={`https://i.pravatar.cc/40?img=${img}`}
                      />
                      <AvatarFallback className="text-xs bg-white/20 text-white">
                        U
                      </AvatarFallback>{" "}
                    </Avatar>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom — logo strip */}
        </div>
      </div>
    </section>
  );
};

export default Hello;
