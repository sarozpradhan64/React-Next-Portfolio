import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Work } from "@/types/work";

const WorkCard = ({ work }: { work: Work }) => {
  return (
    <div className="group portfolio-item rounded-3xl overflow-hidden relative min-h-[260px] sm:aspect-[4/3] bg-dark-lighter border border-white/5 hover:border-secondary/30 shadow-premium transition-all duration-300">
      <Image
        className="img-fluid object-cover"
        src={work.image}
        alt={work.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-dark via-dark/75 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-95"></div>

      <div className="absolute z-20 bottom-0 left-0 right-0 p-4 sm:p-6">
        <h4 className="text-lg sm:text-xl font-bold text-white mb-2 leading-tight group-hover:text-secondary transition-colors">
          <Link href={`/works/${work.slug}`}>{work.title}</Link>
        </h4>

        <p className="text-xs sm:text-sm text-slate-300 line-clamp-1 mb-4 leading-snug">
          {work.impact_summary || work.description}
        </p>

        <div className="flex justify-between items-center gap-3 flex-wrap">
          <div className="flex flex-wrap gap-1.5">
            {work.stacks.slice(0, 2).map((stack, index) => (
              <span
                key={index}
                className="text-[10px] px-2 py-0.5 bg-white/10 backdrop-blur-md border border-white/10 text-white rounded-md uppercase tracking-wider font-medium"
              >
                {stack}
              </span>
            ))}
            {work.stacks.length > 2 && (
              <span className="text-[10px] px-1.5 py-0.5 bg-white/5 border border-white/10 text-slate-400 rounded-md">
                +{work.stacks.length - 2}
              </span>
            )}
          </div>

          <Link
            href={`/works/${work.slug}`}
            className="text-secondary hover:text-white font-semibold text-xs tracking-wide transition-colors"
          >
            View Detail →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WorkCard;
