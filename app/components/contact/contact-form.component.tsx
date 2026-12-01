"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "../common/icon.component";

const contactAddress = "contacto@impulsaweb.com";

export const ContactForm = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const business = String(form.get("business") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const project = String(form.get("project") ?? "").trim();

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        ...(business ? [`Business: ${business}`] : []),
        `Email: ${email}`,
        "",
        "Project details:",
        project,
      ].join("\n"),
    );

    window.location.href = `mailto:${contactAddress}?subject=${subject}&body=${body}`;
    setMessage("Your email app will open with your request ready to send.");
  };

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-[#b8c9e7] bg-white px-4 text-base text-heading outline-none transition-colors placeholder:text-[#68748b] focus:border-primary focus:ring-4 focus:ring-primary/10 sm:mt-2 sm:rounded-[14px] sm:px-5";

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4 sm:mt-7 sm:space-y-5 md:mt-8 md:space-y-6">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-bold text-heading sm:text-base md:text-lg">
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          required
          className={`h-12 sm:h-14 ${fieldClass}`}
        />
      </div>
      <div>
        <label htmlFor="contact-business" className="block text-sm font-bold text-heading sm:text-base md:text-lg">
          Business
        </label>
        <input
          id="contact-business"
          name="business"
          type="text"
          autoComplete="organization"
          placeholder="Your company"
          className={`h-12 sm:h-14 ${fieldClass}`}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-sm font-bold text-heading sm:text-base md:text-lg">
          Email address <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          className={`h-12 sm:h-14 ${fieldClass}`}
        />
      </div>
      <div>
        <label htmlFor="contact-project" className="block text-sm font-bold text-heading sm:text-base md:text-lg">
          Tell us about your project <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-project"
          name="project"
          placeholder="What do you have in mind?"
          required
          rows={4}
          className={`min-h-28 resize-y py-3 sm:min-h-32 sm:py-4 ${fieldClass}`}
        />
      </div>
      <button
        type="submit"
        className="flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-5 text-base font-bold text-white shadow-button transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-16 sm:gap-3 sm:rounded-[14px] sm:px-6 sm:text-lg"
      >
        Send request
        <Icon name="arrow" className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
      <p className="text-center text-xs text-body sm:text-sm">
        Your information will be treated confidentially.
      </p>
      {message && (
        <p role="status" className="text-center text-sm font-medium text-primary">
          {message}
        </p>
      )}
    </form>
  );
};
