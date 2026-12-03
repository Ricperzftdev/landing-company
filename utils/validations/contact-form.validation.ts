import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  business: z.string().trim().optional(),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
  project: z.string().trim().min(1, "Please describe your project."),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const getContactFormErrors = (error: z.ZodError): ContactFormErrors => {
  const errors: ContactFormErrors = {};

  for (const issue of error.issues) {
    const pathPart = issue.path[0];
    if (typeof pathPart !== "string" || !(pathPart in contactFormSchema.shape)) {
      continue;
    }

    const field = pathPart as keyof ContactFormData;
    errors[field] ??= issue.message;
  }

  return errors;
};

export const validateContactForm = (data: unknown) => {
  if (contactFormSchema.validate(data)) {
    return { success: true, data: contactFormSchema.parse(data) } as const;
  }

  const result = contactFormSchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data } as const;
  }

  return {
    success: false,
    errors: getContactFormErrors(result.error),
  } as const;
};
