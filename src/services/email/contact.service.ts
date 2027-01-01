import { sendEmail } from "./nodemailer.service";


interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const submitContactForm = async ({
  name,
  email,
  subject,
  message,
}: ContactInput): Promise<void> => {
  await sendEmail({
    to: process.env.CONTACT_EMAIL!,
    subject: `Portfolio Contact: ${subject}`,
    text: `
      Name: ${name}
      Email: ${email}
      Subject: ${subject}

      Message:
      ${message}
    `,
    html: `
      <h2>New Portfolio Contact Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  });
};