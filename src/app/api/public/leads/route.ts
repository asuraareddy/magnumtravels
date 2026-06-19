import { NextResponse } from "next/server";
import { createResourceItem, Lead } from "@/lib/db-adapter";
import { appendLeadToGoogleSheet } from "@/lib/gsheets";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      phone,
      whatsApp,
      email,
      destination,
      travelDate,
      service,
      message,
      adults,
      children,
      recaptchaToken,
    } = body;

    // Validate required fields
    if (!name || !phone || !service) {
      return NextResponse.json(
        { error: "Name, Phone, and Service are required fields." },
        { status: 400 }
      );
    }

    // Optional reCAPTCHA verification
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (recaptchaSecret && recaptchaToken) {
      try {
        const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecret}&response=${recaptchaToken}`;
        const recaptchaRes = await fetch(verifyUrl, { method: "POST" });
        const recaptchaData = await recaptchaRes.json();
        if (!recaptchaData.success) {
          return NextResponse.json(
            { error: "Spam protection: reCAPTCHA verification failed." },
            { status: 400 }
          );
        }
      } catch (err) {
        console.error("reCAPTCHA validation error:", err);
      }
    }

    // Create timestamp
    const now = new Date();
    const dateStr = now.toISOString().split("T")[0]; // YYYY-MM-DD
    const timeStr = now.toTimeString().split(" ")[0]; // HH:MM:SS

    const newLead: Omit<Lead, "id"> = {
      date: dateStr,
      time: timeStr,
      name,
      phone,
      whatsApp: !!whatsApp,
      email: email || "",
      destination: destination || "General Inquiry",
      travelDate: travelDate || "",
      service,
      message: message || "",
      status: "New",
      adults: adults ? parseInt(adults, 10) : undefined,
      children: children ? parseInt(children, 10) : undefined,
    };

    // Save lead to local db
    const savedLead = await createResourceItem("leads", newLead as any);

    // Sync to Google Sheets in background
    // We run it asynchronously to avoid delaying the API response for the user
    appendLeadToGoogleSheet(savedLead).catch((err) => {
      console.error("Failed to append lead to Google Sheet in background:", err);
    });

    return NextResponse.json({
      success: true,
      message: "Your travel inquiry has been submitted successfully. Our team will contact you shortly.",
      leadId: savedLead.id,
    });
  } catch (error) {
    console.error("Public Lead POST Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
