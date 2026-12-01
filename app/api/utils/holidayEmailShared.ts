export type HolidayAudience = "customer" | "prospect";
export type HolidayOccasion = "christmas-new-year" | "new-year";

export interface HolidayEmailOptions {
  recipientName?: string;
  year?: number;
  audience?: HolidayAudience;
  occasion?: HolidayOccasion;
}

export function escapeHolidayEmailText(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

interface HolidayShellOptions {
  occasion: HolidayOccasion;
  year: number;
  preheader: string;
  bodyHtml: string;
}

export function renderHolidayEmailShell({ occasion, year, preheader, bodyHtml }: HolidayShellOptions): string {
  const isChristmas = occasion === "christmas-new-year";
  const title = isChristmas ? `Merry Christmas &amp; Happy New Year!` : `Happy New Year ${year}!`;
  const accent = isChristmas ? "#d7b65d" : "#e7c66b";
  const heroImageUrl = isChristmas
    ? "https://www.agsuitetech.com/email/christmas-festive-balanced-option.jpg"
    : "https://www.agsuitetech.com/email/happy-new-year-full-graphic-v6.jpg";
  const heroAlt = isChristmas
    ? `Merry Christmas and Happy New Year ${year}`
    : `Happy New Year ${year}`;

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${title}</title>
  <!--[if mso]><style>body,table,td,p,a,span,h1{font-family:Arial,Helvetica,sans-serif!important}</style><![endif]-->
  <style type="text/css">
    body{margin:0;padding:0;min-width:100%;background:#081426;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}
    table{border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0}img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;display:block}a{text-decoration:none}
    @media only screen and (max-width:620px){.email-container{width:100%!important;max-width:100%!important}.content-padding{padding-left:20px!important;padding-right:20px!important}.partner-cell,.social-cell{display:block!important;width:100%!important;padding:12px 0!important;border-right:0!important}.hero-image{width:100%!important;height:auto!important}.signature-card{width:100%!important}}
  </style>
</head>
<body style="margin:0;padding:0;background:#081426;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif">
  <div style="display:none;font-size:1px;color:#081426;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden">${preheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#081426">
    <tr><td align="center" style="padding:14px 12px 28px">
      <!--[if (gte mso 9)|(IE)]><table role="presentation" width="600" align="center"><tr><td><![endif]-->
      <table role="presentation" class="email-container" width="100%" border="0" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #d8e0ea;box-shadow:0 12px 35px rgba(0,0,0,.32)">
        <tr><td align="center" style="padding:13px 20px;background:#ffffff;border-bottom:2px solid ${accent}">
          <a href="https://www.agsuitetech.com/" target="_blank" rel="noopener noreferrer"><img src="https://www.agsuitetech.com/email/agsuite-logo.png" alt="AGSuite Technologies" width="180" style="width:180px;max-width:100%;height:auto;margin:0 auto" /></a>
        </td></tr>
        <tr><td align="center" bgcolor="#10264f" style="padding:0;background:#10264f;line-height:0">
          <a href="https://www.agsuitetech.com/" target="_blank" rel="noopener noreferrer"><img class="hero-image" src="${heroImageUrl}" alt="${heroAlt}" width="600" style="display:block;width:100%;max-width:600px;height:auto" /></a>
        </td></tr>
        <tr><td class="content-padding" style="padding:28px 34px 26px;background:#ffffff;color:#334155">
          ${bodyHtml}
          <table role="presentation" class="signature-card" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-top:22px;border-left:3px solid ${accent};background:#f8fafc">
            <tr><td style="padding:13px 16px">
              <p style="margin:0 0 5px;font-size:13px;color:#64748b">With warm regards,</p>
              <p style="margin:0;font-size:15px;line-height:1.5;font-weight:800;color:#172033">Ankur Goyal</p>
              <p style="margin:0;font-size:13px;color:#64748b">CEO, AGSuite Technologies</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td align="center" style="padding:18px 20px;background:#f8fafc;border-top:1px solid #e2e8f0">
          <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
            <td class="partner-cell" width="54%" align="center" valign="middle" style="padding:0 16px 0 0;border-right:1px solid #e2e8f0">
              <p style="margin:0 0 8px;font-size:10px;font-weight:800;letter-spacing:1.5px;color:#64748b">TECHNOLOGY PARTNERS</p>
              <a href="https://www.agsuitetech.com/" target="_blank" rel="noopener noreferrer"><img src="https://www.agsuitetech.com/email/img/partners-logos.png" alt="Oracle NetSuite Solution Provider Partner and Zoho Premium Partner" width="380" style="width:380px;max-width:90%;height:auto;margin:0 auto" /></a>
            </td>
            <td class="social-cell" width="46%" align="center" valign="middle" style="padding:0 0 0 16px">
              <p style="margin:0 0 10px;font-size:10px;font-weight:800;color:#64748b;letter-spacing:.8px">FOLLOW &amp; STAY CONNECTED</p>
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center"><tr>
                <td style="padding:0 4px"><a href="https://www.linkedin.com/company/agsuitetech/" target="_blank"><img src="https://www.agsuitetech.com/email/img/44994ddd001121ef78ab.png" alt="LinkedIn" width="32" height="32" style="width:32px;height:32px;border-radius:6px" /></a></td>
                <td style="padding:0 4px"><a href="https://www.facebook.com/AGSuiteTech" target="_blank"><img src="https://www.agsuitetech.com/email/img/f365fd888609adb4592a.png" alt="Facebook" width="32" height="32" style="width:32px;height:32px;border-radius:6px" /></a></td>
                <td style="padding:0 4px"><a href="https://www.instagram.com/agsuitetech/" target="_blank"><img src="https://www.agsuitetech.com/email/img/3581a585b3c1ed74caa7.png" alt="Instagram" width="32" height="32" style="width:32px;height:32px;border-radius:6px" /></a></td>
              </tr></table>
            </td>
          </tr></table>
        </td></tr>
      </table>
      <!--[if (gte mso 9)|(IE)]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`;
}
