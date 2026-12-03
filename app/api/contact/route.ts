import { validateContactForm } from "@/utils/validations/contact-form.validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const result = validateContactForm(body);
  if (!result.success) {
    return Response.json(
      {
        success: false,
        message: "Please check the form fields.",
        errors: result.errors,
      },
      { status: 422 },
    );
  }

  return Response.json({ success: true });
}
