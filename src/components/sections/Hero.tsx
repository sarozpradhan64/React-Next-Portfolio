import React from "react";
import Link from "next/link";
import Image from "next/image";
import metas from "@/data/metaData";
import Button from "../Button";
import { ArrowUpRight, Download } from "lucide-react";

const Hero = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between min-h-[70vh] py-12 gap-12">
      <div className="flex-1 text-center lg:text-start">
        <h3 className="text-lg md:text-xl text-secondary mb-3 font-bold tracking-widest uppercase">
          Hi 👋, I&apos;m
        </h3>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 text-white font-extrabold tracking-tight leading-tight">
          {metas.user.name}
        </h1>

        <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 bg-gradient-to-r from-secondary via-orange-400 to-amber-300 bg-clip-text text-transparent leading-snug">
          {metas.user.role}
        </div>
        
        <p className="max-w-2xl text-slate-300 text-base sm:text-lg mb-10 leading-relaxed mx-auto lg:mx-0">
          {metas.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
          <Link href="/works" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto px-8 flex items-center justify-center gap-2">
              <span>Explore projects</span>
              <ArrowUpRight className="w-4 h-4 inline" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex-1 flex justify-center lg:justify-end">
        <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px]">

          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
            <Image
              src={metas.photoPath}
              fill
              alt={`${metas.user.name} Portfolio Photo`}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
