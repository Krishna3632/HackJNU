import { sendMail } from "@/lib/nodemailer";
import siteConfig from "@/config/metadata";

export default async function sendPaymentSuccessEmail(
    userName: string,
    email: string,
    planName: string,
    amount: number,
    validTill: string | null
) {
    await sendMail({
        subject: "Payment Confirmed 🎉 Welcome to Your Premium Journey",
        recipient: email,
        text: `Hey ${userName},

Thank you for your trust in Unidash.

Your payment has been successfully processed and your premium access is now active.

Plan: ${planName}
Amount Paid: ₹${amount}
Valid Till: ${validTill}

You now have full access to premium features designed to accelerate your growth:
• Daily habit & streak tracking
• Structured learning sheets & comprehensive analytics
• Progress insights & personal reflections
• Exclusive premium-only features

This is more than just a tool—it's your partner in building a better version of yourself.

Consistency compounds. Show up daily, and let the system work for you.

Let's grow together.

– Team Unidash`,
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #FDFDF9; color: #3e3e3e; border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
            
            <div style="text-align: center; margin-bottom: 30px;">
                <h1 style="color: #33F9FF; font-size: 36px; font-weight: bold; letter-spacing: 2px; margin: 0; font-family: 'Courier New', monospace;">Unidash</h1>
                <p style="font-size: 16px; color: #666666; margin-top: 8px; font-style: italic;">
                    You’re officially inside 🚀
                </p>
            </div>

            <div style="border-top: 3px solid #33F9FF; margin: 20px 0;"></div>

            <h2 style="color: #33F9FF; text-align: center; margin-bottom: 20px;">
                Payment Successful
            </h2>

            <p style="font-size: 16px;">Hey ${userName},</p>

            <p style="font-size: 16px; line-height: 1.6;">
                Thank you for trusting <strong>Unidash</strong>. Your payment has been successfully processed,
                and your premium access is now active.
            </p>

            <div style="background: linear-gradient(135deg, #33F9FF, #00C9D1); border-radius: 12px; padding: 25px; margin: 30px 0; text-align: center;">
                <p style="margin: 0; font-size: 14px; text-transform: uppercase;">Plan Activated</p>
                <p style="font-size: 22px; font-weight: bold; margin: 10px 0;">${planName}</p>
                <p style="font-size: 14px;">Amount Paid: ₹${amount}</p>
                <p style="font-size: 14px;">Valid Till: ${validTill}</p>
            </div>

            <ul style="font-size: 15px; line-height: 1.8; padding-left: 20px;">
                <li>Daily habit & streak tracking</li>
                <li>Structured learning sheets</li>
                <li>Progress analytics & reflections</li>
                <li>Premium-only features and updates</li>
            </ul>

            <div style="background-color: #e8f4fd; border-radius: 8px; padding: 18px; margin: 25px 0; border: 1px solid #33F9FF;">
                <p style="margin: 0; font-size: 14px;">
                    Consistency compounds. Show up daily. Let the system work for you.
                </p>
            </div>

            <p style="font-size: 15px;">
                Need help? Reach out at
                <a href="mailto:ankushsingh.dev@gmail.com" style="color: #33F9FF; text-decoration: none;">
                    ankushsingh.dev@gmail.com
                </a>
            </p>

            <div style="border-top: 1px solid #cccccc; margin: 30px 0;"></div>

            <div style="text-align: center; font-size: 13px; color: #888888;">
                <p>Built with ❤️ by <strong>Ankush Singh</strong></p>
                <p>&copy; 2025 Unidash</p>
            </div>
        </div>
        `
    });
}
