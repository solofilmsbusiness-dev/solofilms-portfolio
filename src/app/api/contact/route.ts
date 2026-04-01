import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, service, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required" },
      { status: 400 }
    );
  }

  // Log the contact submission (replace with email service in production)
  console.log("Contact form submission:", {
    name,
    email,
    service,
    message,
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json({ success: true });
}
