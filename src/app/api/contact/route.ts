import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept to avoid tipping off bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you! Your message has been received.",
      });
    }

    const fullName = (body.fullName ?? "").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid full name (2-120 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 3 || subject.length > 160) {
      return NextResponse.json(
        { error: "Please enter a subject (3-160 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        { error: "Please enter a message of at least 10 characters." },
        { status: 400 }
      );
    }

    // Optional email delivery via Resend if configured in environment
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL || "dhruvbaisla05@gmail.com";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${fullName}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        console.error("Resend delivery failed:", await resendRes.text());
        return NextResponse.json(
          { error: "Unable to deliver email right now. Please email dhruvbaisla05@gmail.com directly." },
          { status: 502 }
        );
      }
    } else {
      console.info("[Portfolio Contact Enquiry]", {
        fullName,
        email,
        subject,
        messageLength: message.length,
        receivedAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Dhruv will get back to you soon.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please check your inputs and try again." },
      { status: 400 }
    );
  }
}
