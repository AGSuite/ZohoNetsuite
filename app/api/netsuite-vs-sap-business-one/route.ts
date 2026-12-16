import { NextResponse } from "next/server";
import { getTransporter, defaultSender } from "@/app/api/utils/mailer";

const recent = new Map<string, number>();
const clean = (value: unknown, max = 200) => String(value ?? "").trim().replace(/[<>]/g, "").slice(0, max);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const firstName = clean(body.firstName, 80), lastName = clean(body.lastName, 80), email = clean(body.email, 180).toLowerCase();
    const freeEmailDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "live.com", "icloud.com"];
    const isFreeEmail = freeEmailDomains.some((domain) => email.endsWith(`@${domain}`));
    if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || isFreeEmail || body.consent !== "yes") return NextResponse.json({ message: "Please complete all required fields." }, { status: 400 });
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return NextResponse.json({ message: "Email service is not configured." }, { status: 503 });
    const key = `${email}:${request.headers.get("x-forwarded-for") || "unknown"}`;
    const previous = recent.get(key);
    if (previous && Date.now() - previous < 60_000) return NextResponse.json({ message: "Please wait before submitting again." }, { status: 429 });
    recent.set(key, Date.now());
    const guideUrl = process.env.NETSUITE_SAP_COMPARISON_GUIDE_URL;
    const transporter = getTransporter();
    const submittedAt = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    await transporter.sendMail({ from: defaultSender, to: "nikhil.khode@agsuitetech.com", replyTo: email, subject: "New Lead | Oracle NetSuite vs SAP Business One Comparison Guide", html: `<h2>New comparison-guide lead</h2><p><b>First name:</b> ${firstName}</p><p><b>Last name:</b> ${lastName}</p><p><b>Business email:</b> ${email}</p><p><b>Privacy consent:</b> Yes</p><p><b>Submitted:</b> ${submittedAt}</p><p><b>Source:</b> ${clean(body.source, 500)}</p><p><b>Campaign:</b> Oracle NetSuite vs SAP Business One</p>` });
    await transporter.sendMail({ from: defaultSender, to: email, subject: "Thank You – Your Oracle NetSuite vs SAP Business One Comparison Guide", html: `<p>Hi ${firstName},</p><p>Thank you for your interest in our Oracle NetSuite vs SAP Business One comparison guide.</p><p>Our guide highlights key considerations to help you evaluate your ERP requirements and prepare for your next stage of growth.</p>${guideUrl ? `<p><a href="${guideUrl}">Access Your Comparison Guide</a></p>` : "<p>Our team will share the guide access link shortly.</p>"}<p>If you would like to explore Oracle NetSuite further, our experts at AGSuite Technologies are available to help.</p><p>Best Regards,<br/>Team AGSuite Technologies</p>` });
    return NextResponse.json({ ok: true });
  } catch (error) { console.error("Comparison guide email error", error); return NextResponse.json({ message: "We could not submit your request. Please try again." }, { status: 500 }); }
}