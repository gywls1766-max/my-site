// app/api/contact/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// ✅ Node 런타임 강제 (Vercel 기본 Edge 런타임에서는 nodemailer 작동안 함)
export const runtime = "nodejs";

// ✅ TypeScript에서 이 파일이 모듈임을 명시
export {};

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    // 환경 변수 가져오기
    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      console.error("❌ SMTP 환경변수 누락");
      return NextResponse.json({ ok: false, error: "SMTP 환경변수 누락" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 465,
      secure: SMTP_SECURE === "true",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const info = await transporter.sendMail({
      from: `"문의폼" <${SMTP_USER}>`,
      to: MAIL_TO || SMTP_USER,
      replyTo: `"${name}" <${email}>`,
      subject: `📬 웹사이트 문의: ${name}`,
      text: `${name} (${email})\n\n${message}`,
      html: `
        <h3>새로운 문의가 도착했습니다.</h3>
        <p><b>이름:</b> ${name}</p>
        <p><b>이메일:</b> ${email}</p>
        <p><b>내용:</b></p>
        <pre style="white-space:pre-wrap;">${message}</pre>
      `,
    });

    console.log("✅ 메일 전송 성공:", info.messageId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("❌ 메일 전송 실패:", err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
export {};

