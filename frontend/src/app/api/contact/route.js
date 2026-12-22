import nodemailer from "nodemailer";
import { clientConfirmationTemplate, notificationTemplate, clientConfirmationText, notificationText } from "./emailTemplates";

const truncate = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : undefined;

// Best-effort MongoDB save (portfolio DB, `contacts` collection) so a lead
// is never lost if email delivery fails. Failures are logged, not fatal.
async function saveContactToDb(doc) {
  if (!process.env.MONGODB_URI) {
    console.log("[CONTACT] MONGODB_URI not set, skipping DB save");
    return;
  }
  try {
    const { connectToDatabase } = await import("@/lib/mongodb");
    const { Contact } = await import("@/models/Contact");
    await connectToDatabase();
    await Contact.create(doc);
    console.log("[CONTACT] Saved submission to MongoDB (contacts)");
  } catch (err) {
    console.error("[CONTACT] MongoDB save failed:", err.message);
  }
}

export async function POST(req) {
  console.log("[CONTACT] Hit /api/contact", { method: req.method, url: req.url });
  try {
    const body = await req.json();
    const { name, email, message, source, businessType, requirement, existingUrl, details, utm, website } = body;
    console.log("[CONTACT] Received:", { name, email });

    // Honeypot filled = bot: pretend success, store/send nothing.
    if (typeof website === "string" && website.trim()) {
      console.log("[CONTACT] Honeypot triggered, dropping submission");
      return Response.json({ success: true, message: "Message sent successfully!" });
    }

    if (!name || !email || !message) {
      console.log("[CONTACT] Missing fields");
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    if (typeof email !== "string" || !email.includes("@")) {
      console.log("[CONTACT] Invalid email");
      return Response.json({ error: "Invalid email" }, { status: 400 });
    }

    await saveContactToDb({
      name: truncate(name, 200),
      email: truncate(email, 254),
      message: truncate(message, 10000),
      source: truncate(source, 100),
      businessType: truncate(businessType, 200),
      requirement: truncate(requirement, 100),
      existingUrl: truncate(existingUrl, 500),
      details: truncate(details, 5000),
      utm:
        utm && typeof utm === "object"
          ? {
              source: truncate(utm.utm_source ?? utm.source, 200),
              medium: truncate(utm.utm_medium ?? utm.medium, 200),
              campaign: truncate(utm.utm_campaign ?? utm.campaign, 200),
              content: truncate(utm.utm_content ?? utm.content, 200),
            }
          : undefined,
    });

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD || !process.env.CONTACT_TO_EMAIL) {
      console.error("[CONTACT] Missing env vars:", {
        GMAIL_USER: !!process.env.GMAIL_USER,
        GMAIL_APP_PASSWORD: !!process.env.GMAIL_APP_PASSWORD,
        CONTACT_TO_EMAIL: !!process.env.CONTACT_TO_EMAIL,
      });
      return Response.json({ error: "Email configuration is missing" }, { status: 500 });
    }

    console.log("[CONTACT] Env vars OK, sending emails...");

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.verify();

    // 1. Notify yourself — to your business alias AND directly to Gmail so
    // delivery never depends on the Cloudflare Email Routing forward alone
    await transporter.sendMail({
      from: `"Rejish Khanal" <${process.env.GMAIL_USER}>`,
      to: [process.env.CONTACT_TO_EMAIL, process.env.GMAIL_USER],
      replyTo: email,
      subject: `New contact form message from ${name}`,
      text: notificationText(name, email, message),
      html: notificationTemplate(name, email, message),
    });

    // 2. Confirmation to client — reply goes to your business email
    await transporter.sendMail({
      from: `"Rejish Khanal" <${process.env.GMAIL_USER}>`,
      to: email,
      replyTo: process.env.CONTACT_TO_EMAIL,
      subject: "Thank you for contacting Rejish Khanal",
      text: clientConfirmationText(name, message),
      html: clientConfirmationTemplate(name, message),
    });

    console.log("[CONTACT] Emails sent successfully");
    return Response.json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("[CONTACT] Error:", err.message, err.stack);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}
