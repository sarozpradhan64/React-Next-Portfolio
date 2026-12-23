import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import WorkDetailSkeleton from "@/components/skeleton/WorkDetailSkeleton";
import ShareButton from "../_partials/ShareButton";
import workData from "@/data/workData";
import {
  Code,
  ExternalLink,
  MoveLeft,
  Server,
  Layout,
  Database,
  Cloud,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { Work } from "@/types/work";
import { notFound } from "next/navigation";
import metas from "@/data/metaData";

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = workData.find((w) => slug === w.slug);

  return {
    title: work ? `${work.title} - Engineering Case Study | ${metas.user.name}` : "Work Not Found",
    description: work ? (work.impact_summary || work.description) : "Engineering case study details.",
  };
}

export default async function Page({
  params,
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const work: Work | null = workData.find((w) => slug === w.slug) || null;

  if (!work) {
    return notFound();
  }

  const hasArchitecture =
    work.architecture &&
    (work.architecture.backend ||
      work.architecture.frontend ||
      work.architecture.database ||
      work.architecture.infrastructure);

  return (
    <FrontendLayout title="">
      {!work ? (
        <WorkDetailSkeleton />
      ) : (
        <article className="max-w-5xl mx-auto space-y-12">
          {/* Top Navigation */}
          <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
            <Link
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-secondary font-medium transition-colors"
              href="/works"
            >
              <MoveLeft className="w-4 h-4" />
              <span>Back to Works</span>
            </Link>

            <div className="flex items-center gap-3">
              <ShareButton title={work.title} url={`/works/${work.slug}`} />
            </div>
          </div>

          {/* Header Section */}
          <header className="space-y-4 border-b border-white/10 pb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {work.title}
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
              {work.impact_summary || work.description}
            </p>

            {/* CTAs */}
            <div className="flex items-center gap-4 flex-wrap pt-2">
              {work.href && (
                <a
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-indigo-600 text-white font-semibold text-sm shadow-md transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View Live System</span>
                </a>
              )}

              {work.source && (
                <a
                  href={work.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-sm transition-all duration-300"
                >
                  <Code className="w-4 h-4" />
                  <span>View Source Code</span>
                </a>
              )}
            </div>
          </header>

          {/* Visual Preview */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-dark-lighter">
            <Image
              src={work.image}
              alt={`Engineering case study - ${work.title}`}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>

          {/* Quick Specifications Meta Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-dark-lighter rounded-2xl border border-white/5">
            <div>
              <div className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-1">
                Engineering Role
              </div>
              <div className="text-white font-semibold text-sm sm:text-base">
                {work.role}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-1">
                Organization / Client
              </div>
              <div className="text-white font-semibold text-sm sm:text-base">
                {work.company || "Independent"}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-1">
                System Classification
              </div>
              <div className="text-white font-semibold text-sm sm:text-base">
                {work.type}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-1">
                Release Timeline
              </div>
              <div className="text-white font-semibold text-sm sm:text-base">
                {work.year}
              </div>
            </div>
          </div>

          {/* Tech Stacks Tags */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Technologies &amp; Frameworks
            </h3>
            <div className="flex flex-wrap gap-2">
              {work.stacks.map((stack, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-white/5 border border-white/10 text-slate-200 text-xs font-mono uppercase tracking-wider rounded-lg"
                >
                  {stack}
                </span>
              ))}
            </div>
          </div>

          {/* Problem & Product Context (Overview) */}
          <section className="space-y-4 pt-4">
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-secondary rounded-full"></span>
              Problem Statement &amp; Product Context
            </h2>
            <div className="text-slate-300 leading-relaxed text-base sm:text-lg space-y-4">
              <p>{work.overview || work.description}</p>
            </div>
          </section>

          {/* System Architecture Breakdown */}
          {hasArchitecture && (
            <section className="space-y-6 pt-4">
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-1.5 h-6 bg-secondary rounded-full"></span>
                System Architecture
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                {work.architecture?.backend && (
                  <div className="p-6 bg-dark-lighter rounded-2xl border border-white/5 hover:border-white/10 transition-colors space-y-2">
                    <div className="flex items-center gap-3 text-secondary font-bold text-sm tracking-wide uppercase">
                      <Server className="w-4 h-4" />
                      <span>Backend &amp; API Layer</span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {work.architecture.backend}
                    </p>
                  </div>
                )}

                {work.architecture?.frontend && (
                  <div className="p-6 bg-dark-lighter rounded-2xl border border-white/5 hover:border-white/10 transition-colors space-y-2">
                    <div className="flex items-center gap-3 text-secondary font-bold text-sm tracking-wide uppercase">
                      <Layout className="w-4 h-4" />
                      <span>Frontend &amp; UI Architecture</span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {work.architecture.frontend}
                    </p>
                  </div>
                )}

                {work.architecture?.database && (
                  <div className="p-6 bg-dark-lighter rounded-2xl border border-white/5 hover:border-white/10 transition-colors space-y-2">
                    <div className="flex items-center gap-3 text-secondary font-bold text-sm tracking-wide uppercase">
                      <Database className="w-4 h-4" />
                      <span>Database &amp; Data Models</span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {work.architecture.database}
                    </p>
                  </div>
                )}

                {work.architecture?.infrastructure && (
                  <div className="p-6 bg-dark-lighter rounded-2xl border border-white/5 hover:border-white/10 transition-colors space-y-2">
                    <div className="flex items-center gap-3 text-secondary font-bold text-sm tracking-wide uppercase">
                      <Cloud className="w-4 h-4" />
                      <span>DevOps &amp; Infrastructure</span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {work.architecture.infrastructure}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Key Technical Contributions & Engineering Challenges Solved */}
          {work.keyFeatures && work.keyFeatures.length > 0 && (
            <section className="space-y-6 pt-4">
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="w-1.5 h-6 bg-secondary rounded-full"></span>
                Key Technical Contributions &amp; Engineering Solutions
              </h2>

              <div className="grid gap-4">
                {work.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-dark-lighter rounded-2xl border border-white/5 flex items-start gap-4 hover:border-secondary/30 transition-all duration-300"
                  >
                    <div className="mt-1 w-6 h-6 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center shrink-0 text-secondary">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div className="text-slate-200 text-sm sm:text-base leading-relaxed">
                      {feature}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Navigation */}
          <div className="pt-8 border-t border-white/10 flex items-center justify-between flex-wrap gap-4">
            <Link
              href="/works"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-colors"
            >
              <MoveLeft className="w-4 h-4" />
              <span>Explore More Projects</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary hover:bg-amber-400 text-dark font-bold text-sm transition-colors"
            >
              <span>Get In Touch</span>
            </Link>
          </div>
        </article>
      )}
    </FrontendLayout>
  );
}
