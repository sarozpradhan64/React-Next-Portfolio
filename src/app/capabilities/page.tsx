import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import { capabilitiesData } from "@/data/data";
import metas from "@/data/metaData";
import { ArrowRight, MoveLeft } from "lucide-react";

export const metadata: Metadata = {
  title: `Engineering Capabilities & Impact | ${metas.user.name}`,
  description:
    "Explore core engineering capabilities across Enterprise SaaS, High-Concurrency Backend APIs, AI/LLM Integration, and Cloud Infrastructure.",
};

export default function CapabilitiesPage() {
  return (
    <FrontendLayout title="Engineering Capabilities & Impact">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="space-y-4">
          <Link
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-secondary font-medium transition-colors"
            href="/"
          >
            <MoveLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            Architectural leadership and engineering execution across scalable enterprise platforms,
            high-traffic API systems, LLM pipelines, and containerized cloud environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {capabilitiesData.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <Link
                key={index}
                href={`/capabilities/${capability.slug}`}
                className="bg-dark-lighter p-8 rounded-3xl border border-white/5 hover:border-secondary/40 transition-all duration-300 flex flex-col justify-between group shadow-premium hover:shadow-premium-hover block"
              >
                <div>
                  <div className="w-16 h-16 mb-6 flex items-center justify-center p-4 bg-primary/10 rounded-2xl border border-primary/20 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-full h-full text-secondary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors">
                    {capability.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {capability.overview}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-secondary group-hover:text-white transition-colors">
                  <span>Explore Architecture &amp; Case Studies</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </FrontendLayout>
  );
}
