
import { NextResponse } from "next/server";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzyz7_kbciFwfrnc_knwRAXpjuGN4Ly07KN-_LLc23c9jiLLhS2VLE6FLbSg_0dzPPj/exec";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const data = await request.json();

    const required = [
      "Name",
      "Business",
      "Email",
      "Service",
      "Project",
    ];

    for (const field of required) {
      if (!String(data[field] || "").trim()) {
        return NextResponse.json(
          {
            success: false,
            message: `${field} is required`,
          },
          { status: 400 }
        );
      }
    }

    const fields = {
      Name: 100,
      Business: 150,
      Email: 150,
      Phone: 20,
      Service: 100,
      Budget: 100,
      Project: 3000,
    };

    const formData = new URLSearchParams();

    for (const [field, limit] of Object.entries(fields)) {
      formData.append(
        field,
        String(data[field] || "")
          .trim()
          .slice(0, limit)
      );
    }

    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      body: formData,
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });

    const text = await response.text();

    let result;

    try {
      result = JSON.parse(text);
    } catch {
      throw new Error("Invalid Apps Script response.");
    }

    console.log("GOOGLE SHEET RESPONSE:", result);

    if (
      !response.ok ||
      result.success !== true ||
      result.saved !== true ||
      !Number.isInteger(result.row) ||
      result.row < 2 ||
      result.sheetName !== "Jugaad"
    ) {
      throw new Error(
        result.message ||
        "Google Sheet save confirmation failed."
      );
    }

    console.log("DATA SAVED AT ROW:", result.row);
    console.log("SHEET NAME:", result.sheetName);
    console.log("SPREADSHEET URL:", result.spreadsheetUrl);

    return NextResponse.json({
      success: true,
      message: "Inquiry submitted successfully",
    });

  } catch (error) {
    console.error("CONTACT API ERROR:", error.message);

    return NextResponse.json(
      {
        success: false,
        message:
          process.env.NODE_ENV === "development"
            ? error.message
            : "Unable to confirm submission.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Marketing Jugaad Contact API is running",
  });
}
