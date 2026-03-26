import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();
    const { client, month, ratings, averageScore, comment, submittedAt } = body;

    // Build the email HTML
    const ratingRows = Object.entries(ratings as Record<string, number>)
      .map(
        ([category, score]) =>
          `<tr>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;text-transform:capitalize;">${category}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:center;font-weight:bold;">${score}/5</td>
          </tr>`
      )
      .join("");

    const html = `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto;color:#1a1a1a;">
        <h2 style="color:#d4a843;margin-bottom:4px;">New Survey Response</h2>
        <p style="color:#666;margin-top:0;">Submitted ${new Date(submittedAt).toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" })}</p>

        <table style="width:100%;border-collapse:collapse;margin:16px 0;">
          <tr style="background:#f5f5f5;">
            <td style="padding:8px 12px;font-weight:600;">Client</td>
            <td style="padding:8px 12px;">${client}</td>
          </tr>
          <tr>
            <td style="padding:8px 12px;font-weight:600;">Month</td>
            <td style="padding:8px 12px;">${month}</td>
          </tr>
          <tr style="background:#f5f5f5;">
            <td style="padding:8px 12px;font-weight:600;">Average Score</td>
            <td style="padding:8px 12px;font-weight:bold;color:#d4a843;">${averageScore}/5</td>
          </tr>
        </table>

        <h3 style="margin-bottom:8px;">Ratings Breakdown</h3>
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          <tr style="background:#f5f5f5;">
            <th style="padding:8px 12px;text-align:left;">Category</th>
            <th style="padding:8px 12px;text-align:center;">Score</th>
          </tr>
          ${ratingRows}
        </table>

        ${
          comment
            ? `<h3 style="margin-bottom:8px;">Additional Comments</h3>
               <div style="background:#f9f9f9;border-left:3px solid #d4a843;padding:12px 16px;border-radius:4px;">
                 <p style="margin:0;white-space:pre-wrap;">${comment}</p>
               </div>`
            : ""
        }

        <hr style="margin:24px 0;border:none;border-top:1px solid #eee;">
        <p style="color:#999;font-size:12px;">This email was sent automatically from the GetKNone client feedback survey.</p>
      </div>
    `;

    await resend.emails.send({
      from: "GetKNone Surveys <surveys@getknone.com>",
      to: "manager@getknone.com",
      subject: `Survey Response: ${client} — ${month} (${averageScore}/5)`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Survey email error:", error);
    return NextResponse.json(
      { error: "Failed to submit survey" },
      { status: 500 }
    );
  }
}
