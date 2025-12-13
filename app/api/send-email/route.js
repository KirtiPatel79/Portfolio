import { NextResponse } from "next/server";
import { Resend } from 'resend';
import { getDeviceInfo, getClientIP } from '@/lib/deviceInfo'
import { sendDiscordWebhook } from '@/lib/discord'
import { validateContactForm, validatePayloadSize } from '@/lib/validation'

export async function POST(request) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate payload size to prevent DOS attacks
    if (!validatePayloadSize(body, 50)) {
      return NextResponse.json(
        { message: "Request payload too large" },
        { status: 413 }
      );
    }

    // Validate and sanitize form data
    const validation = validateContactForm(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: validation.errors
        },
        { status: 400 }
      );
    }

    const { name, email, message } = validation.sanitized;

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const YOUR_EMAIL = process.env.YOUR_EMAIL;
    const FROM_EMAIL = process.env.FROM_EMAIL;
    const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

    // Validate API key before initializing Resend client
    if (!RESEND_API_KEY) {
      return NextResponse.json(
        { message: "Email service not configured. Please add RESEND_API_KEY to .env" },
        { status: 500 }
      );
    }

    // Initialize Resend client only after API key validation
    const resend = new Resend(RESEND_API_KEY);

    // Get IP and device info (now secured with validation)
    const ip = getClientIP(request);
    const deviceInfo = getDeviceInfo(request);

    // Send email via Resend
    try {
      const { data, error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: YOUR_EMAIL,
        replyTo: email,
        subject: `Portfolio Contact: Message from ${name}`,
        html: `
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>New Contact Form Submission</title>
          </head>
          <body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f3f4f6; padding: 40px 20px;">
              <tr>
                <td align="center">
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); overflow: hidden;">

                    <!-- Header -->
                    <tr>
                      <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 40px 30px; text-align: center;">
                        <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">
                          📬 New Contact Form Submission
                        </h1>
                        <p style="margin: 10px 0 0; color: rgba(255, 255, 255, 0.9); font-size: 14px; font-weight: 400;">
                          You have received a new message from your portfolio website
                        </p>
                      </td>
                    </tr>

                    <!-- Sender Information Card -->
                    <tr>
                      <td style="padding: 30px 40px;">
                        <div style="background: linear-gradient(135deg, #f6f8fb 0%, #ffffff 100%); border-radius: 8px; padding: 24px; border: 1px solid #e5e7eb;">
                          <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 18px; font-weight: 600; display: flex; align-items: center;">
                            <span style="display: inline-block; width: 4px; height: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 2px; margin-right: 12px;"></span>
                            Contact Information
                          </h2>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                            <tr>
                              <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                  <tr>
                                    <td style="width: 120px; color: #6b7280; font-size: 14px; font-weight: 500;">Name:</td>
                                    <td style="color: #111827; font-size: 15px; font-weight: 600;">${name}</td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                            <tr>
                              <td style="padding: 12px 0;">
                                <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                                  <tr>
                                    <td style="width: 120px; color: #6b7280; font-size: 14px; font-weight: 500;">Email:</td>
                                    <td>
                                      <a href="mailto:${email}" style="color: #667eea; font-size: 15px; font-weight: 600; text-decoration: none; border-bottom: 1px solid #667eea; padding-bottom: 1px;">
                                        ${email}
                                      </a>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>
                        </div>
                      </td>
                    </tr>

                    <!-- Message Card -->
                    <tr>
                      <td style="padding: 0 40px 30px;">
                        <div style="background-color: #ffffff; border-radius: 8px; padding: 24px; border: 1px solid #e5e7eb;">
                          <h2 style="margin: 0 0 16px; color: #1f2937; font-size: 18px; font-weight: 600; display: flex; align-items: center;">
                            <span style="display: inline-block; width: 4px; height: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 2px; margin-right: 12px;"></span>
                            Message
                          </h2>
                          <div style="background-color: #f9fafb; border-left: 4px solid #667eea; padding: 20px; border-radius: 6px; color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-wrap; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
                            ${message}
                          </div>
                        </div>
                      </td>
                    </tr>

                    <!-- Visitor Information Card -->
                    <tr>
                      <td style="padding: 0 40px 30px;">
                        <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border-radius: 8px; padding: 20px; border: 1px solid #fbbf24;">
                          <h3 style="margin: 0 0 16px; color: #92400e; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">
                            🔍 Visitor Information
                          </h3>
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: rgba(255, 255, 255, 0.7); border-radius: 6px; padding: 16px;">
                            <tr>
                              <td style="padding: 8px 0; color: #78350f; font-size: 13px; font-weight: 500; width: 140px;">IP Address:</td>
                              <td style="padding: 8px 0; color: #92400e; font-size: 13px; font-family: 'Courier New', monospace;">${ip}</td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 0; color: #78350f; font-size: 13px; font-weight: 500;">Device:</td>
                              <td style="padding: 8px 0; color: #92400e; font-size: 13px;">${deviceInfo.deviceType}</td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 0; color: #78350f; font-size: 13px; font-weight: 500;">Browser:</td>
                              <td style="padding: 8px 0; color: #92400e; font-size: 13px;">${deviceInfo.browser}</td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 0; color: #78350f; font-size: 13px; font-weight: 500;">OS:</td>
                              <td style="padding: 8px 0; color: #92400e; font-size: 13px;">${deviceInfo.os}</td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 0; color: #78350f; font-size: 13px; font-weight: 500;">Language:</td>
                              <td style="padding: 8px 0; color: #92400e; font-size: 13px;">${deviceInfo.language}</td>
                            </tr>
                            <tr>
                              <td style="padding: 8px 0; color: #78350f; font-size: 13px; font-weight: 500;">Timestamp:</td>
                              <td style="padding: 8px 0; color: #92400e; font-size: 13px;">${deviceInfo.timestamp}</td>
                            </tr>
                          </table>
                        </div>
                      </td>
                    </tr>

                    <!-- Reply Button -->
                    <tr>
                      <td style="padding: 0 40px 30px; text-align: center;">
                        <a href="mailto:${email}?subject=Re: Your message from kpatel.site" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-size: 15px; font-weight: 600; box-shadow: 0 4px 6px rgba(102, 126, 234, 0.3); transition: all 0.3s ease;">
                          ✉️ Reply to ${name}
                        </a>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="background-color: #f9fafb; padding: 24px 40px; text-align: center; border-top: 1px solid #e5e7eb;">
                        <p style="margin: 0; color: #9ca3af; font-size: 12px; line-height: 1.5;">
                          This email was sent from your portfolio contact form
                        </p>
                        <p style="margin: 8px 0 0; color: #d1d5db; font-size: 11px;">
                          © ${new Date().getFullYear()} Kirti Patel. All rights reserved.
                        </p>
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

      // Check for error first (Resend returns { data, error } structure)
      if (error) {
        console.error("Resend API error:", error);
        return NextResponse.json(
          {
            message: error.message || "Failed to send email. Please try again or contact directly.",
            error: error
          },
          { status: 500 }
        );
      }

      // Verify email was actually sent successfully
      if (!data || !data.id) {
        console.error("Resend invalid response:", data);
        return NextResponse.json(
          {
            message: "Failed to send email. Please try again or contact directly.",
            error: "Invalid response from email service",
            ...(process.env.NODE_ENV === 'development' && { response: data })
          },
          { status: 500 }
        );
      }

      // Send Discord notification ONLY if email was successfully sent
      if (DISCORD_WEBHOOK_URL && data.id) {
        try {
          await sendDiscordWebhook(
            DISCORD_WEBHOOK_URL,
            {
              name,
              email,
              message,
              ip,
              deviceInfo,
            },
            "form"
          );
        } catch (discordError) {
          // Log but don't fail the request if Discord webhook fails
          console.error("Discord webhook failed:", discordError);
        }
      }

      return NextResponse.json(
        { message: "Email sent successfully" },
        { status: 200 }
      );
    } catch (resendError) {
      // Log error information
      console.error("Resend API error:", {
        message: resendError?.message,
        statusCode: resendError?.statusCode,
      });

      // Extract user-friendly error message
      let errorMessage = "Failed to send email. Please try again or contact directly.";

      if (resendError?.message) {
        // Check for common Resend API errors
        if (resendError.message.includes("API key")) {
          errorMessage = "Email service configuration error. Please contact the website administrator.";
        } else if (resendError.message.includes("domain") || resendError.message.includes("FROM_EMAIL")) {
          errorMessage = "Email sending domain not verified. Please contact the website administrator.";
        } else if (resendError.message.includes("rate limit") || resendError.message.includes("quota")) {
          errorMessage = "Email service temporarily unavailable. Please try again later.";
        } else {
          // Include the actual error message for debugging (in development)
          if (process.env.NODE_ENV === 'development') {
            errorMessage = `Email error: ${resendError.message}`;
          }
        }
      }

      return NextResponse.json(
        {
          message: errorMessage,
          ...(process.env.NODE_ENV === 'development' && {
            error: resendError?.message,
            details: resendError?.response
          })
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send email" },
      { status: 500 }
    );
  }
}
