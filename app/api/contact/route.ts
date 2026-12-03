import { validateContactForm } from "@/utils/validations/contact-form.validation";
import { Resend } from "resend";

export async function POST(request: Request) {
  let parsingJson = true;

  try {
    const body: unknown = await request.json();
    parsingJson = false;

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

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json(
        { success: false, message: "Email delivery is not configured." },
        { status: 503 },
      );
    }

    const { name, business, email, project } = result.data;

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "richardperezdev@gmail.com",
      replyTo: email,
      subject: `Contact request from ${name}`,
      text: [
        `Name: ${name}`,
        `Business: ${business || "Not provided"}`,
        `Email: ${email}`,
        "",
        "Project details:",
        project,
      ].join("\n"),
    });

    if (error || !data) {
      throw error ?? new Error("Resend returned no email data.");
    }

    console.info("Resend contact email sent:", data.id);
    return Response.json({ success: true });
  } catch (error) {
    if (parsingJson) {
      return Response.json(
        { success: false, message: "Invalid JSON body." },
        { status: 400 },
      );
    }

    console.error("Resend contact email failed:", error);
    return Response.json(
      { success: false, message: "The email could not be sent. Please try again." },
      { status: 502 },
    );
  }
}
