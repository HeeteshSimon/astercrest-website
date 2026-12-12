import "server-only";
import type { ContactInput } from "@/lib/contact-schema";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function renderEnquiryEmail(data: ContactInput, meta: { ip: string; userAgent: string }) {
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company || "—"],
    ["Service", data.service],
    ["Budget", data.budget || "—"],
  ];

  const text = [
    "New project enquiry from astercrest website",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Project description:",
    data.message,
    "",
    `Submitted from IP ${meta.ip}`,
  ].join("\n");

  const html = `<!doctype html><html><body style="margin:0;background:#f4f5f8;font-family:Inter,Segoe UI,Arial,sans-serif;color:#0f172a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0">
<tr><td style="background:#080B14;padding:24px 28px;color:#F8FAFC;font-size:18px;font-weight:600">AsterCrest · New project enquiry</td></tr>
<tr><td style="padding:28px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:6px 0;width:120px;color:#64748b;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#0f172a">${esc(v)}</td></tr>`,
  )
  .join("")}
</table>
<p style="margin:24px 0 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#64748b">Project description</p>
<div style="white-space:pre-wrap;font-size:14px;line-height:1.6;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px">${esc(data.message)}</div>
<p style="margin:24px 0 0;font-size:12px;color:#94a3b8">Reply directly to this email to respond to ${esc(data.name)}. Submitted from IP ${esc(meta.ip)} · ${esc(meta.userAgent.slice(0, 160))}</p>
</td></tr></table></td></tr></table></body></html>`;

  return { text, html };
}
