# Corporate Email Templates — Deployment & Zoho Mail Guide

## 1. Asset Upload Paths (Required Before Sending)

The HTML templates reference absolute `https://` URLs on each company's live domain. Upload the generated files from `email-assets/` into each Next.js project's `public/email/` folder and redeploy:

| Local Source File | Upload Destination in Repo | Live URL Used by Email Templates |
| :--- | :--- | :--- |
| `email-assets/afroportico/logo.png` | `Afroportico integrated services limited/public/email/logo.png` | `https://afroportico.com/email/logo.png` |
| `email-assets/afroportico/hero.jpg` | `Afroportico integrated services limited/public/email/hero.jpg` | `https://afroportico.com/email/hero.jpg` |
| `email-assets/meddyglobal/logo.png` | `Meddy Global/public/email/logo.png` | `https://www.meddyglobalsolutionsltd.com/email/logo.png` |
| `email-assets/meddyglobal/hero.jpg` | `Meddy Global/public/email/hero.jpg` | `https://www.meddyglobalsolutionsltd.com/email/hero.jpg` |

Once deployed, verify each URL returns `200 OK` with:

```bash
curl -I https://afroportico.com/email/logo.png
curl -I https://afroportico.com/email/hero.jpg
curl -I https://www.meddyglobalsolutionsltd.com/email/logo.png
curl -I https://www.meddyglobalsolutionsltd.com/email/hero.jpg
```

---

## 2. How to Paste & Save as a Template in Zoho Mail

1. Open `index.html` in a browser (or open the `.html` file directly).
2. Select the template tab (`Afroportico Welcome`, `Afroportico Official`, `Meddy Welcome`, or `Meddy Official`) and click **Copy HTML for Zoho**.
3. Sign in to **Zoho Mail** (`https://mail.zoho.com`).
4. Click **New Mail**.
5. In the **From** dropdown, select **`info@afroportico.com`** or **`info@meddyglobalsolutionsltd.com`**.
6. In the compose toolbar, click **More Options (`>>`) → Insert HTML**, paste the copied HTML, and click **Insert**.
7. To save it for reuse: click **More Options (`>>`) → Save as Template** (or create it directly under **Templates** in Zoho Mail).
8. Replace all `[bracketed]` placeholders before sending.

---

## 3. Merge-Field Placeholders

### Welcome Templates (`afroportico-welcome.html`, `meddyglobal-welcome.html`)
- `[Recipient Name]` — Client or contact person's name (e.g., `Mr. Adeyemi` or `Procurement Team`).

### Official Correspondence Templates (`afroportico-official-message.html`, `meddyglobal-official-message.html`)
- `[DD Month YYYY]` — Date of correspondence (e.g., `09 December 2026`).
- `[AISL/REF/2026/001]` / `[MGSL/REF/2026/001]` — Internal quotation, tender, or project reference number.
- `[Quotation / Tender / Project Update]` — Concise email subject/purpose.
- `[Recipient Name, Organisation]` — Addressee name and company.
- `[Recipient Name]` — Salutation name.
- `[Write your message here...]` / `[Add next steps...]` — Main correspondence paragraphs.
- `[Full Name]` / `[Job Title]` — Sender's name and role in the signature block.
- *Optional button:* Delete the `<!-- Optional Single Button Row -->` `<table>` if no CTA link is needed.
