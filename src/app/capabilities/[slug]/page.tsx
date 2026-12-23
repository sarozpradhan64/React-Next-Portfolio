import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import { capabilitiesData } from "@/data/data";
import metas from "@/data/metaData";
import {
  MoveLeft,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Code2,
  Cpu,
} from "lucide-react";

export async function generateStaticParams() {
  return capabilitiesData.map((capability) => ({
    slug: capability.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const capability = capabilitiesData.find((c) => c.slug === slug);

  return {
    title: capability
      ? `${capability.title} | Engineering Capabilities | ${metas.user.name}`
      : "Capability Not Found",
    description: capability ? capability.tagline : metas.description,
  };
}

export default async function Page({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const capability = capabilitiesData.find((c) => c.slug === slug);

  if (!capability) {
    return notFound();
  }

  const IconComponent = capability.icon;

  return (
    <FrontendLayout title="">
      <article className="max-w-5xl mx-auto space-y-16">
        {/* Top Back Navigation */}
        <div className="pt-2">
          <Link
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-secondary font-medium transition-colors"
            href="/#capabilities"
          >
            <MoveLeft className="w-4 h-4" />
            <span>Back to Capabilities</span>
          </Link>
        </div>

        {/* Hero Header */}
        <header className="space-y-6 border-b border-white/10 pb-12">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 shrink-0 flex items-center justify-center p-5 bg-primary/10 rounded-3xl border border-primary/25 shadow-lg">
              <IconComponent className="w-full h-full text-secondary" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-secondary block mb-1">
                Engineering Domain &amp; Impact
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {capability.title}
              </h1>
            </div>
          </div>

          <p className="text-xl sm:text-2xl text-slate-200 font-semibold leading-relaxed">
            {capability.tagline}
          </p>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-4xl">
            {capability.overview}
          </p>
        </header>

        {/* Technical Approach */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Methodology &amp; Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
              <span className="w-2 h-7 bg-secondary rounded-full"></span>
              Technical Approach
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {capability.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-8 bg-dark-lighter rounded-2xl border border-white/5 hover:border-secondary/30 transition-all duration-300 flex flex-col justify-between group shadow-premium"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-secondary px-2.5 py-1 rounded-md bg-secondary/10 border border-secondary/20">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-secondary transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Deliverables */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Capabilities in Action
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
              <span className="w-2 h-7 bg-secondary rounded-full"></span>
              Engineering Deliverables
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {capability.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="p-5 bg-dark-lighter rounded-2xl border border-white/5 flex items-center gap-4 hover:border-secondary/30 transition-all duration-300"
              >
                <div className="w-6 h-6 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center shrink-0 text-secondary">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-slate-200 text-sm sm:text-base font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Real-World Production Case Studies */}
        {capability.caseStudies && capability.caseStudies.length > 0 && (
          <section className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Proven Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-2 h-7 bg-secondary rounded-full"></span>
                Associated Production Case Studies
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {capability.caseStudies.map((study, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-dark-lighter rounded-2xl border border-white/5 flex flex-col justify-between group hover:border-secondary/40 transition-all duration-300 shadow-premium"
                >
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-white group-hover:text-secondary transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {study.description}
                    </p>
                  </div>

                  {study.slug && (
                    <div className="pt-4 mt-4 border-t border-white/5">
                      <Link
                        href={`/works/${study.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary hover:text-white transition-colors"
                      >
                        <span>View Full Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Navigation & Action Footer */}
        <div className="pt-12 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
          <Link
            href="/#capabilities"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-colors"
          >
            <MoveLeft className="w-4 h-4" />
            <span>All Capabilities</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-secondary hover:bg-amber-400 text-dark font-bold text-sm transition-colors"
          >
            <span>Get In Touch</span>
          </Link>
        </div>
      </article>
    </FrontendLayout>
  );
}
