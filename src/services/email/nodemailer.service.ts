import { mailTransporter } from "@/config/nodemailer.config";
import { SendEmailInput } from "./shared/send-email.interface";


export const sendEmail = async ({
  to,
  subject,
  text,
  html,
}: SendEmailInput): Promise<void> => {
  try {
    await mailTransporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      text,
      html,
    });
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to send email",
    );
  }
};