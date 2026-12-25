import { createServerFn } from '@tanstack/react-start'
import nodemailer from 'nodemailer'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(2000),
})

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export const sendContactEmail = createServerFn({ method: 'POST' })
  .validator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const gmailUser = process.env.GMAIL_USER
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD
    const contactToEmail = process.env.CONTACT_TO_EMAIL

    if (!gmailUser || !gmailAppPassword || !contactToEmail) {
      console.error(
        'Contact email is not configured. Set GMAIL_USER, GMAIL_APP_PASSWORD, and CONTACT_TO_EMAIL.',
      )
      return {
        success: false,
        error:
          'Email sending is not configured yet. Please try again later or email me directly.',
      }
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    })

    const textBody = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject}`,
      '',
      data.message,
    ].join('\n')

    const htmlBody = `
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(data.message).replaceAll('\n', '<br />')}</p>
    `

    try {
      await transporter.sendMail({
        from: `"Doran Yilla Portfolio" <${gmailUser}>`,
        to: contactToEmail,
        replyTo: data.email,
        subject: `Portfolio contact: ${data.subject} — ${data.name}`,
        text: textBody,
        html: htmlBody,
      })

      return { success: true }
    } catch (error) {
      console.error('Failed to send contact email:', error)
      return {
        success: false,
        error: 'Something went wrong sending your message. Please try again.',
      }
    }
  })
