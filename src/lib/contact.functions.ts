import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(2000),
});

export const sendContactEmail = createServerFn({ method: "POST" })
  .validator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    // TODO: Wire to Lovable transactional email once sender domain is verified.
    // The contact form UI is ready; email sending will activate after domain setup.
    console.log("Contact form submission:", {
      from: data.email,
      name: data.name,
      subject: data.subject,
      message: data.message,
    });

    return {
      success: false,
      error:
        "Email sending is not configured yet. Please complete the sender domain setup in Cloud → Emails.",
    };
  });
