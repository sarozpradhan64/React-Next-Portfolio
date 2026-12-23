"use client";

import React, { FormEvent, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const form = useRef<HTMLFormElement | null>(null);
  const [message, setMessage] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const clearFieldError = (field: string) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setIsLoading(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const newErrors: Record<string, string> = {};

    for (const [key, value] of formData.entries()) {
      if (key === "mobile") {
        continue;
      }
      const trimmed = typeof value === "string" ? value.trim() : "";
      if (!trimmed) {
        newErrors[key] = `The ${key.replace("_", " ")} is required.`;
      } else if (key === "email" && !/\S+@\S+\.\S+/.test(trimmed)) {
        newErrors[key] = "Please enter a valid email address.";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAIL_JS_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID as string,
        form.current,
        {
          publicKey: process.env.NEXT_PUBLIC_EMAIL_JS_PUBLIC_KEY,
        }
      )
      .then(
        () => {
          form.current?.reset();
          setMessage({
            success: true,
            message: "Message sent successfully.",
          });
          setErrors({});
          setIsLoading(false);
        },
        (error: { text?: string } | string) => {
          const errorText =
            typeof error === "string"
              ? error
              : error?.text || "Failed to send message. Please try again.";
          setMessage({ success: false, message: errorText });
          setIsLoading(false);
          setErrors({});
        }
      );
  };

  const inputClassName =
    "block w-full rounded-xl bg-dark-lighter border border-white/10 px-4 py-3 text-white text-sm placeholder:text-slate-500 focus:border-secondary focus:outline-none transition-colors";

  return (
    <form ref={form} onSubmit={sendEmail} method="POST">
      <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="first-name"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            First name
          </label>
          <input
            type="text"
            name="first_name"
            id="first-name"
            autoComplete="given-name"
            placeholder="John"
            onChange={() => clearFieldError("first_name")}
            className={inputClassName}
          />
          {errors.first_name && (
            <p className="mt-1.5 text-xs text-red-400">{errors.first_name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="last_name"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            Last name
          </label>
          <input
            type="text"
            name="last_name"
            id="last_name"
            autoComplete="family-name"
            placeholder="Doe"
            onChange={() => clearFieldError("last_name")}
            className={inputClassName}
          />
          {errors.last_name && (
            <p className="mt-1.5 text-xs text-red-400">{errors.last_name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            onChange={() => clearFieldError("email")}
            className={inputClassName}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            Mobile{" "}
            <span className="text-slate-500 font-normal text-xs">
              (Optional)
            </span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            placeholder="+977-98XXXXXXXX"
            className={inputClassName}
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell me about your project or idea..."
            onChange={() => clearFieldError("message")}
            className={inputClassName}
            defaultValue=""
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex justify-center items-center w-full sm:w-auto px-8 py-3 rounded-xl bg-secondary hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-sm font-bold text-dark transition-colors"
        >
          {isLoading ? <div className="btn-spinner"></div> : "Send Message"}
        </button>
      </div>

      {message && (
        <div
          className={`mt-5 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm border ${
            message.success
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-red-500/10 border-red-500/30 text-red-300"
          }`}
        >
          {message.success ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          )}
          <span>{message.message}</span>
        </div>
      )}
    </form>
  );
}
