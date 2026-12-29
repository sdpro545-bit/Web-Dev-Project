---
name: zoho-mail-domain-setup
description: >-
  Complete end-to-end guide and DNS verification workflow for setting up a
  custom email domain with Zoho Mail. Use when the user asks to configure Zoho
  Mail for a custom domain, set up MX/SPF/DKIM/DMARC records for Zoho, verify
  domain ownership, configure SMTP/IMAP clients, or troubleshoot Zoho email
  deliverability.
---

# Zoho Mail Custom Domain Setup

Full, end-to-end workflow to connect a custom domain (`yourdomain.com`) to Zoho Mail, configure authentication (SPF, DKIM, DMARC), set up users and mail clients, and verify live DNS propagation.

## Prerequisites Checklist

Before starting, confirm with the user:
1. **Domain name** (e.g., `example.com`) and **DNS provider** (Cloudflare, Namecheap, GoDaddy, Route 53, Hostinger, etc.).
2. **Zoho Data Center / Region** — determined by the URL of their Zoho Mail Admin Console (`mailadmin.zoho.com`, `.eu`, `.in`, `.com.au`, `.jp`, `.zohocloud.ca`, `.sa`, `.uk`). See [regional-endpoints.md](./references/regional-endpoints.md).
3. **Plan tier** — Free (up to 5 users, webmail/Zoho app only; no IMAP/POP/SMTP on newer free plans) vs. Paid (Mail Lite / Mail Premium / Workplace — includes IMAP/SMTP, custom webmail URL, larger attachments).

---

## Step 1: Add & Verify Domain Ownership

1. Sign in to the **Zoho Mail Admin Console** (`https://mailadmin.zoho.<region>`).
2. Go to **Domains** → **Add** and enter `yourdomain.com`.
3. Choose a verification method (prefer **TXT** or **CNAME**; avoid HTML file upload unless DNS access is unavailable):
   - **TXT Method (Recommended):**
     - **Type:** `TXT`
     - **Host / Name:** `@` (or root domain)
     - **Value:** `zoho-verification=zbXXXXXXXX.zmverify.zoho.<region>` *(copy exact string from Zoho)*
   - **CNAME Method:**
     - **Type:** `CNAME`
     - **Host / Name:** `zbXXXXXXXX` *(unique code from Zoho)*
     - **Target / Value:** `zmverify.zoho.<region>`
     - **Proxy (Cloudflare):** Must be **DNS only** (grey cloud), never Proxied.
4. Click **Verify TXT Record** / **Verify CNAME** in Zoho Admin Console.

---

## Step 2: Configure MX Records (Inbound Mail)

Remove any existing/conflicting MX records from previous providers, then add Zoho's three MX records for the user's region (example below is US `.com`; adjust suffix per [regional-endpoints.md](./references/regional-endpoints.md)):

| Type | Host / Name | Priority | Points To / Value | TTL |
| :--- | :--- | :--- | :--- | :--- |
| `MX` | `@` | `10` | `mx.zoho.com` | `3600` (or Auto) |
| `MX` | `@` | `20` | `mx2.zoho.com` | `3600` (or Auto) |
| `MX` | `@` | `50` | `mx3.zoho.com` | `3600` (or Auto) |

> **Note:** Some DNS panels require a trailing dot (e.g., `mx.zoho.com.`). Never proxy MX-related records.

---

## Step 3: Configure Email Authentication (SPF, DKIM, DMARC)

### 1. SPF Record (Authorized Senders)
A domain **must have only one `v=spf1` TXT record**. If one already exists (e.g., for Resend, SendGrid, Google, etc.), merge the `include:` mechanisms into the single record rather than creating a second TXT record.

- **Type:** `TXT`
- **Host / Name:** `@`
- **Value (Zoho only):** `v=spf1 include:zohomail.com ~all` *(or regional equivalent such as `include:zohomail.eu`, `include:zohomail.in` — always match what Zoho Admin Console displays)*
- **Strictness:** Use `~all` (softfail) during initial rollout/testing; switch to `-all` (hardfail) once all senders are confirmed.

### 2. DKIM Record (Cryptographic Signing)
1. In Zoho Mail Admin Console, go to **Domains** → select domain → **Email Configuration** → **DKIM**.
2. Click **Add** to create a selector (default: `zoho`, or a custom name like `zoho2026`).
3. Copy the generated TXT record into DNS:
   - **Type:** `TXT`
   - **Host / Name:** `<selector>._domainkey` *(e.g., `zoho._domainkey`; do not double-append the domain if your DNS panel auto-appends it)*
   - **Value:** `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQ...` *(exact public key from Zoho)*
4. Return to Zoho Admin Console, click **Verify**, and toggle the DKIM selector **ON / Enabled**.

### 3. DMARC Record (Policy & Reporting)
Add a DMARC TXT record to instruct receiving mail servers how to handle SPF/DKIM failures:

- **Type:** `TXT`
- **Host / Name:** `_dmarc`
- **Phase 1 (Monitor — first 1–2 weeks):**
  `v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com; fo=1`
- **Phase 2 (Quarantine — after confirming legitimate mail passes):**
  `v=DMARC1; p=quarantine; pct=100; rua=mailto:dmarc@yourdomain.com`
- **Phase 3 (Reject — full enforcement):**
  `v=DMARC1; p=reject; pct=100; rua=mailto:dmarc@yourdomain.com`

---

## Step 4: Users, Aliases, Catch-All & Custom Login URL

1. **Create Users:** In Zoho Admin Console → **Users** → **Add**, create primary mailboxes (e.g., `hello@yourdomain.com`, `admin@yourdomain.com`).
2. **Email Aliases & Groups:** Add role aliases (`support@`, `info@`, `billing@`) to an existing user or create a **Group** to avoid paying for extra user licenses.
3. **Catch-All (Optional):** Under **Domains** → **Email Configuration** → **Catch-all**, route mistyped addresses to a designated mailbox (use sparingly to limit spam).
4. **Custom Webmail URL (Paid Plans):**
   - Add a `CNAME` record: `mail` → `business.zoho.<region>` (Cloudflare: **DNS only** while Zoho provisions SSL).
   - Enable under **Domains** → **Custom URL** in Zoho Admin Console.

---

## Step 5: Mail Client & App Integration (IMAP / SMTP)

When connecting external mail clients (Apple Mail, Outlook, Thunderbird) or application backends (Nodemailer, Django, Next.js):

- **IMAP (Incoming):** `imap.zoho.<region>`, Port `993`, SSL/TLS
- **SMTP (Outgoing):** `smtp.zoho.<region>`, Port `465` (SSL) or Port `587` (STARTTLS), Authentication required
- **Two-Factor Authentication (2FA):** If 2FA is enabled on the Zoho account (recommended), standard passwords will fail. Generate an **App-Specific Password** at `https://accounts.zoho.<region>` → **Security** → **App Passwords**.
- **Sender Match:** The `From` address in SMTP must match the authenticated Zoho user or one of their verified aliases.

---

## Step 6: Verify Live DNS Setup

Run the bundled PowerShell verification script from the workspace to check live DNS propagation for MX, SPF, DKIM, DMARC, and optional custom `mail.` CNAME:

```powershell
powershell -ExecutionPolicy Bypass -File ".agents/skills/zoho-mail-domain-setup/scripts/verify_zoho_dns.ps1" -Domain "yourdomain.com" -DkimSelector "zoho" -Region "com"
```

### Verification Pass Criteria
- **MX:** Only Zoho MX hosts (`mx.zoho.<region>`, `mx2...`, `mx3...`) are present with priorities `10`, `20`, `50`.
- **SPF:** Exactly one `v=spf1` TXT record exists and includes Zoho's SPF domain.
- **DKIM:** `<selector>._domainkey.<domain>` resolves to a valid `v=DKIM1; k=rsa; p=...` TXT record, and is enabled in Zoho Admin Console.
- **DMARC:** `_dmarc.<domain>` resolves to a valid `v=DMARC1` TXT record.
- **End-to-End Test:** Send a test email to an external Gmail/Outlook address and inspect headers (`Authentication-Results`) to confirm `spf=pass`, `dkim=pass`, and `dmarc=pass`.
