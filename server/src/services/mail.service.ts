import nodemailer, { Transporter } from 'nodemailer';
import config from '../config';

interface MailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

const { mailFrom, mailHost, mailPassword, mailUser, frontendUrl } = config;

class MailService {
  private transporter: Transporter;
  private mailFrom: string = mailFrom;
  private frontendUrl: string = frontendUrl;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: mailHost,
      port: 465,
      secure: true,
      auth: {
        user: mailUser,
        pass: mailPassword,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });
  }

  get embedLogo(): string {
    return `https://res.cloudinary.com/dev-storage/image/upload/v1729174364/logo-main_epbl8t.png`;
  }

  private async sendEmail(options: MailOptions) {
    try {
      await this.transporter.sendMail({ from: this.mailFrom, ...options });
    } catch (err) {
      console.error('Transporter: Error sending email', err);
      throw new Error('Transporter: Error sending email');
    }
  }

  async sendVerificationCode(to: string, name: string, code: string) {
    const subject = 'Verify Your Account';
    const text = `Hi ${name}. \nWelcome to Blackpoint. Your verification code is ${code}.`;

    const html = `
      <div style="font-family: 'Bricolage Grotesque', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4; color: #333;">
        <!-- Header with logo -->
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="${this.embedLogo}" alt="Company Logo" style="max-width: 150px;" />
        </div>

        <div style="background-color: #ffffff; padding: 20px; border-radius: 5px;">
          <h2 style="color: #333;">Hi ${name},</h2>
          <p>Welcome to Blackpoint! Please use the following code to verify your account:</p>
          <p style="font-size: 24px; font-weight: bold; color: #4CAF50;">${code}</p>
          <p>This code expires in 10 minutes.</p>
        </div>

        <!-- Disclaimer -->
        <p style="font-size: 12px; color: #999; margin-top: 20px;">
          If you did not request this email, please ignore it or contact our support team at <a href="mailto:support@blackpoint.com" style="color: #4CAF50;">support@blackpoint.com</a>.
        </p>

        <p style="font-size: 12px; color: #999; text-align: center;">
          &copy; ${new Date().getFullYear()} Blackpoint. All rights reserved.
        </p>
      </div>
    `;
    await this.sendEmail({ to, subject, text, html });
  }

  // Method to send reset password email
  async sendResetPasswordMail(to: string, name: string, resetLink: string) {
    const subject = 'Reset Your Password';
    const text = `Hi ${name}, \nPlease use the following link to reset your password: ${resetLink}. The link expires in 10 minutes.`;

    const html = `
      <div style="font-family: 'Bricolage Grotesque', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4; color: #333;">
        <!-- Header with logo -->
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="${this.embedLogo}" alt="Company Logo" style="max-width: 150px;" />
        </div>

        <div style="background-color: #f2f2f2; padding: 20px; border-radius: 5px;">
          <h2 style="color: #333;">Hi ${name},</h2>
          <p>We received a request to reset your password. You can reset your password by clicking the button below:</p>
          <a href="${resetLink}" style="display: inline-block; padding: 10px 20px; background-color: #4CAF50; color: #ffffff; text-decoration: none; border-radius: 5px;">Reset Password</a>
          <p>If you did not request this password reset, please ignore this email or contact support.</p>
        </div>

        <!-- Disclaimer -->
        <p style="font-size: 12px; color: #999; margin-top: 20px;  text-align: center;">
          If you have any questions or concerns, feel free to contact our support team at <a href="mailto:Blackpoint@blackpoint.market" style="color: #4CAF50;">support@blackpoint.com</a>.
        </p>

        <p style="font-size: 12px; color: #999; text-align: center;">
          &copy; ${new Date().getFullYear()} Blackpoint. All rights reserved.
        </p>
      </div>
    `;

    await this.sendEmail({ to, subject, text, html });
  }

  async sendContactUsMail(
    to: string,
    fullName: string,
    phoneNumber: string,
    message: string
  ) {
    const subject = 'We have successfully received your message.';
    const text = `Hi ${fullName}, \nThank you for reaching out. We have successfully received your message and will respond within 5 business days.`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4; color: #333;">
        <!-- Header with logo -->
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="${this.embedLogo}" alt="Company Logo" style="max-width: 150px;" />
        </div>

        <!-- Message Content -->
        <div style="background-color: #ffffff; padding: 20px; border-radius: 5px;">
          <h2 style="color: #333;">Hello ${fullName},</h2>
          <p>Thank you for reaching out to us! We have successfully received your message and will get back to you within 5 business days.</p>
          <p>If you have any further questions or need immediate assistance, feel free to reply to this email or contact our support team.</p>
        </div>

        <!-- Disclaimer -->
         <p style="font-size: 12px; color: #999; margin-top: 20px;  text-align: center;">
          If you have any questions or concerns, feel free to contact our support team at <a href="mailto:Blackpoint@blackpoint.market" style="color: #4CAF50;">support@blackpoint.com</a>.
        </p>

        <p style="font-size: 12px; color: #999; text-align: center;">
          &copy; ${new Date().getFullYear()} Blackpoint. All rights reserved.
        </p>
      </div>`;

    await this.sendEmail({ to, subject, text, html });
    await this.sendEmailToAdmin(fullName, to, phoneNumber, message);
  }
  async sendEmailToAdmin(
    fullName: string,
    email: string,
    phoneNumber: string,
    message: string
  ) {
    const to = 'Blackpoint@blackpoint.market';
    const subject = 'A user has just sent a new message.';
    const text = `Hi Admin, \nA user has just sent a new message.`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f4f4f4; color: #333;">
        <!-- Header with logo -->
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="${this.embedLogo}" alt="Company Logo" style="max-width: 150px;" />
        </div>

        <!-- Message Content -->
        <div style="background-color: #ffffff; padding: 20px; border-radius: 5px;">
          <h2 style="color: #333;">New Message from ${fullName}</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone Number:</strong> ${phoneNumber}</p>
          <p><strong>Message:</strong> ${message}</p>
        </div>

        <!-- Disclaimer -->
        <p style="font-size: 12px; color: #999; margin-top: 20px; text-align: center;">
          If you have any questions or concerns, contact our support team at 
          <a href="mailto:Blackpoint@blackpoint.market" style="color: #4CAF50;">support@blackpoint.com</a>.
        </p>

        <p style="font-size: 12px; color: #999; text-align: center;">
          &copy; ${new Date().getFullYear()} Blackpoint. All rights reserved.
        </p>
      </div>`;

    await this.sendEmail({ to, subject, text, html });
  }
}

const mailService = new MailService();
export default mailService;
