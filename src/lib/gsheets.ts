import { google } from "googleapis";
import { Lead } from "./db-adapter";

export async function appendLeadToGoogleSheet(lead: Lead): Promise<boolean> {
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY;
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;

  if (!clientEmail || !privateKey || !spreadsheetId) {
    console.log(
      `[Google Sheets Sync Bypassed] Lead for ${lead.name} saved locally. Set GOOGLE_SHEETS environment variables to sync in real-time.`
    );
    return false;
  }

  try {
    // Format the private key to handle newline characters properly
    const formattedPrivateKey = privateKey.startsWith('"') && privateKey.endsWith('"')
      ? JSON.parse(privateKey)
      : privateKey.replace(/\\n/g, "\n");

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: formattedPrivateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const values = [
      [
        lead.date,
        lead.time,
        lead.name,
        lead.phone,
        lead.whatsApp ? "Yes" : "No",
        lead.email,
        lead.destination,
        lead.travelDate,
        lead.service,
        lead.message,
        lead.status,
        lead.adults !== undefined ? lead.adults.toString() : "",
        lead.children !== undefined ? lead.children.toString() : "",
      ],
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:N",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values,
      },
    });

    console.log(`[Google Sheets Sync Success] Successfully synced lead for ${lead.name}`);
    return true;
  } catch (error) {
    console.error("Error logging to Google Sheet:", error);
    return false;
  }
}
