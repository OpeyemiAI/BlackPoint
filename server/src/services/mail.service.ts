import nodemailer, { Transporter } from 'nodemailer';

interface MailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

class MailService {
  private transporter: Transporter;
  private mailFrom: string = process.env.MAIL_FROM as string;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });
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
    const subject = 'Verify your Account';
    const text = `Hi ${name}. \nWelcome to Blackpoint. Your verification code is ${code}.`;
    const html = `<strong>Hi ${name}. \nWelcome to Blackpoint. Your verification code is ${code}.</strong>`;

    await this.sendEmail({ to, subject, text, html });
  }

  // Method to send reset password email
  async sendResetPasswordMail(to: string, name: string, resetCode: string) {
    const subject = 'Reset Your Password';
    const text = `Hi ${name}. \nPlease use the following code to reset your password: ${resetCode}. It expires in 10 minutes`;
    const html = `<strong>Hi ${name}. \nPlease use the following code to reset your password:</strong> ${resetCode}. It expires in 10 minutes`;

    await this.sendEmail({ to, subject, text, html });
  }
}
const mailService = new MailService();
export default mailService;
