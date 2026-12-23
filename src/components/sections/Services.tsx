import React from "react";
import data from "@/data/data";
import RevealOnScroll from "../Reveal";
import SectionTitle from "../SectionTitle";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = data.services;
  return (
    <div className="py-16 md:py-24" id="capabilities">
      <div className="max-w-3xl mb-16 text-center mx-auto">
        <SectionTitle title={"Engineering Capabilities & Impact"} position="center" />
        <p className="text-lg text-slate-400 leading-relaxed">
          Architectural expertise and technical leadership across modern full-stack systems, high-concurrency APIs, and cloud infrastructure.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <RevealOnScroll
            key={index}
            className={"h-full"}
            revealGroupName={"service-card"}
          >
            <Link
              href={`/capabilities/${service.slug}`}
              className="h-full bg-dark-lighter p-8 rounded-3xl border border-white/5 hover:border-secondary/40 transition-all duration-300 flex flex-col justify-between group shadow-premium hover:shadow-premium-hover block"
            >
              <div className="flex flex-col sm:flex-row gap-6 mb-6">
                <div className="w-16 h-16 shrink-0 flex items-center justify-center p-4 bg-primary/10 rounded-2xl border border-primary/20 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-full h-full text-secondary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div>
                  <h5 className="text-xl font-bold text-white mb-2 group-hover:text-secondary transition-colors leading-snug">
                    {service.title}
                  </h5>
                  <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-secondary">
                <span>Read more</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
