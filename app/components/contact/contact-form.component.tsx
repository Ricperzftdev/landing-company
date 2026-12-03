"use client";

import { useState, type SubmitEvent } from "react";
import {
  validateContactForm,
  type ContactFormErrors,
} from "@/utils/validations/contact-form.validation";
import { Icon } from "../common/icon.component";

type ContactResponse =
  | { success: true }
  | { success: false; errors?: ContactFormErrors; message?: string };

export const ContactForm = () => {
  const [message, setMessage] = useState("");
  const [messageIsError, setMessageIsError] = useState(false);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      business: form.get("business") ?? undefined,
      email: form.get("email"),
      project: form.get("project"),
    };
    const result = validateContactForm(payload);

    if (!result.success) {
      setErrors(result.errors);
      setMessage("");
      return;
    }

    setErrors({});
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as ContactResponse;

      if (!response.ok || !data.success) {
        setErrors(data.success ? {} : (data.errors ?? {}));
        setMessage(
          data.success
            ? "The request could not be processed."
            : (data.message ?? "Please check the form fields."),
        );
        setMessageIsError(true);
        return;
      }

      setMessage("Your information was validated successfully.");
      setMessageIsError(false);
    } catch {
      setMessage("The request could not be processed. Please try again.");
      setMessageIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-[#b8c9e7] bg-white px-4 text-base text-heading outline-none transition-colors placeholder:text-[#68748b] focus:border-primary focus:ring-4 focus:ring-primary/10 sm:mt-2 sm:rounded-[14px] sm:px-5";

  return (
    <form
      onSubmit={handleSubmit}
      onInput={(event) => {
        const field = (event.target as HTMLInputElement | HTMLTextAreaElement)
          .name as keyof ContactFormErrors;
        setErrors((current) => ({ ...current, [field]: undefined }));
      }}
      noValidate
      className="mt-5 space-y-4 sm:mt-7 sm:space-y-5 md:mt-8 md:space-y-6"
    >
      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-bold text-heading sm:text-base"
        >
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`h-12 sm:h-14 ${fieldClass}`}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="contact-business"
          className="block text-sm font-bold text-heading sm:text-base"
        >
          Business
        </label>
        <input
          id="contact-business"
          name="business"
          type="text"
          autoComplete="organization"
          placeholder="Your company"
          aria-invalid={Boolean(errors.business)}
          aria-describedby={
            errors.business ? "contact-business-error" : undefined
          }
          className={`h-12 sm:h-14 ${fieldClass}`}
        />
        {errors.business && (
          <p id="contact-business-error" className="mt-1 text-sm text-red-700">
            {errors.business}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-bold text-heading sm:text-base"
        >
          Email address <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={`h-12 sm:h-14 ${fieldClass}`}
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-1 text-sm text-red-700">
            {errors.email}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="contact-project"
          className="block text-sm font-bold text-heading sm:text-base"
        >
          Tell us about your project <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-project"
          name="project"
          placeholder="What do you have in mind?"
          required
          rows={4}
          aria-invalid={Boolean(errors.project)}
          aria-describedby={
            errors.project ? "contact-project-error" : undefined
          }
          className={`min-h-28 resize-y py-3 sm:min-h-32 sm:py-4 ${fieldClass}`}
        />
        {errors.project && (
          <p id="contact-project-error" className="mt-1 text-sm text-red-700">
            {errors.project}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-5 text-base font-bold text-white shadow-button transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-14 sm:gap-3 sm:px-6"
      >
        {isSubmitting ? "Validating..." : "Send request"}
        <Icon name="arrow" className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
      {message && (
        <p
          role="status"
          className={`text-center text-sm font-medium ${messageIsError ? "text-red-700" : "text-primary"}`}
        >
          {message}
        </p>
      )}
    </form>
  );
};
