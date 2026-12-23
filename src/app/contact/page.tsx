import React from "react";
import { Metadata } from "next";
import metas from "@/data/metaData";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import ContactForm from "@/components/sections/ContactForm";
import CopyEmailButton from "./_partials/CopyEmailButton";

export const metadata: Metadata = {
  title: `Contact Me | ${metas.user.name}`,
  description:
    "Contact me to discuss your project ideas, collaborate, or get expert consulting to scale your business effectively.",
};

export default function Contact() {
  return (
    <FrontendLayout>
      <div className="py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
              Let&apos;s talk about{" "}
              <span className="text-secondary">your project</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 max-w-xl">
              Got a project in mind or want to collaborate? Drop a message
              below.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:items-start">
            <div className="flex-1">
              <ContactForm />
            </div>

            <aside className="lg:w-72 space-y-6 lg:border-l lg:border-white/10 lg:pl-8">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
                  Email
                </p>
                <a
                  href={`mailto:${metas.user.email}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-secondary transition-colors break-all block mb-3"
                >
                  {metas.user.email}
                </a>
                <CopyEmailButton email={metas.user.email} />
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">
                  Availability
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Open to projects and consulting. Replies within 24 hours.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-4 text-sm">
                <a
                  href="https://www.linkedin.com/in/saroj-pradhan-np/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-secondary transition-colors"
                >
                  LinkedIn →
                </a>
                <a
                  href="https://github.com/sarozpradhan64"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-secondary transition-colors"
                >
                  GitHub →
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </FrontendLayout>
  );
}
