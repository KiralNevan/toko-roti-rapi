import { Resend } from "resend";

import { getSettings } from "@/lib/settings";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function sendInquiryNotification(input: {
  code: string;
  kind: "PESANAN PAKET" | "RFQ INSTANSI";
  name: string;
  organization?: string | null;
  phone: string;
  summary: string;
}): Promise<{ sent: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    return { sent: false, error: "Email belum dikonfigurasi." };
  }

  const settings = await getSettings();
  const to =
    process.env.ADMIN_NOTIFICATION_EMAIL?.trim() || settings.contact.email;
  if (!to) return { sent: false, error: "Email admin belum diatur." };

  const subject = `[${input.kind}] ${input.code} — ${input.name}`;
  const rows = [
    ["Kode", input.code],
    ["Jenis", input.kind],
    ["Nama", input.name],
    ["Instansi", input.organization ?? "-"],
    ["Telepon", input.phone],
    ["Ringkasan", input.summary],
  ];

  const html = `
    <h2>Permintaan baru dari website</h2>
    <table cellpadding="6" cellspacing="0" border="0">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value)}</td></tr>`,
        )
        .join("")}
    </table>
    <p>Buka panel admin untuk menindaklanjuti: <a href="${escapeHtml(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000")}/admin/inbox">Inbox admin</a></p>
  `;

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to: [to],
      subject,
      html,
    });

    if (result.error) {
      return { sent: false, error: result.error.message };
    }
    return { sent: true };
  } catch (error) {
    return {
      sent: false,
      error: error instanceof Error ? error.message : "Email gagal dikirim.",
    };
  }
}
