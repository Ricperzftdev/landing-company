import { validateContactForm } from "@/utils/validations/contact-form.validation";
import { Resend } from "resend";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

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
      html: `
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <title>New contact request</title>
          </head>
          <body style="margin:0;padding:0;background-color:#f3f7fd;font-family:Arial,Helvetica,sans-serif;color:#141f37;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f3f7fd;">
              <tr>
                <td align="center" style="padding:40px 16px;">
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:20px;">
                    <tr>
                      <td style="padding:30px 36px 24px;border-bottom:1px solid #e2e8f0;">
                        <span style="font-size:28px;font-weight:800;letter-spacing:-1.5px;color:#141f37;">NaRi<span style="color:#0d62f3;">.</span></span>
                        <span style="display:block;margin-top:8px;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#0d62f3;">New project inquiry</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:34px 36px 12px;">
                        <h1 style="margin:0 0 12px;font-size:28px;line-height:1.25;letter-spacing:-1px;color:#141f37;">A new conversation starts here.</h1>
                        <p style="margin:0;font-size:15px;line-height:1.7;color:#495267;">Someone reached out through the NaRi contact form. Here are the details of their project.</p>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:20px 36px 8px;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
                          <tr>
                            <td style="padding:14px 0;border-bottom:1px solid #e2e8f0;font-size:13px;font-weight:700;color:#64748b;">Name</td>
                            <td align="right" style="padding:14px 0;border-bottom:1px solid #e2e8f0;font-size:15px;font-weight:600;color:#141f37;word-break:break-word;">${escapeHtml(name)}</td>
                          </tr>
                          <tr>
                            <td style="padding:14px 0;border-bottom:1px solid #e2e8f0;font-size:13px;font-weight:700;color:#64748b;">Business</td>
                            <td align="right" style="padding:14px 0;border-bottom:1px solid #e2e8f0;font-size:15px;font-weight:600;color:#141f37;word-break:break-word;">${escapeHtml(business || "Not provided")}</td>
                          </tr>
                          <tr>
                            <td style="padding:14px 0;font-size:13px;font-weight:700;color:#64748b;">Email</td>
                            <td align="right" style="padding:14px 0;font-size:15px;font-weight:600;color:#0d62f3;word-break:break-word;">${escapeHtml(email)}</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:18px 36px 36px;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#ebf2fe;border:1px solid #dce7f8;border-radius:14px;">
                          <tr>
                            <td style="padding:22px 24px;">
                              <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#0d62f3;">Project details</p>
                              <p style="margin:0;font-size:15px;line-height:1.7;color:#141f37;overflow-wrap:anywhere;">${escapeHtml(project).replace(/\r\n|\r|\n/g, "<br />")}</p>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:20px 36px;background-color:#f8fafc;border-top:1px solid #e2e8f0;border-radius:0 0 20px 20px;font-size:12px;line-height:1.6;color:#64748b;">
                        NaRi Digital &nbsp;&middot;&nbsp; Contact form notification<br />
                        Reply to this email to contact the visitor directly.
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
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
