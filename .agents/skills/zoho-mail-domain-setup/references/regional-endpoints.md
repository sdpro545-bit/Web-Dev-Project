# Zoho Mail Regional Endpoints & DNS Quirks

Always match the DNS records and server hostnames to the data center where the Zoho organization was created. You can check the region from the browser URL in Zoho Mail Admin Console.

## Regional Endpoints

| Region | Admin Console | MX Hosts (`10`, `20`, `50`) | SPF Include | IMAP Host (`993`) | SMTP Host (`465`/`587`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **US (Global)** | `mailadmin.zoho.com` | `mx.zoho.com`, `mx2.zoho.com`, `mx3.zoho.com` | `include:zohomail.com` | `imap.zoho.com` | `smtp.zoho.com` |
| **Europe (EU)** | `mailadmin.zoho.eu` | `mx.zoho.eu`, `mx2.zoho.eu`, `mx3.zoho.eu` | `include:zohomail.eu` | `imap.zoho.eu` | `smtp.zoho.eu` |
| **India (IN)** | `mailadmin.zoho.in` | `mx.zoho.in`, `mx2.zoho.in`, `mx3.zoho.in` | `include:zohomail.in` | `imap.zoho.in` | `smtp.zoho.in` |
| **Australia (AU)** | `mailadmin.zoho.com.au` | `mx.zoho.com.au`, `mx2.zoho.com.au`, `mx3.zoho.com.au` | `include:zohomail.com.au` | `imap.zoho.com.au` | `smtp.zoho.com.au` |
| **Japan (JP)** | `mailadmin.zoho.jp` | `mx.zoho.jp`, `mx2.zoho.jp`, `mx3.zoho.jp` | `include:zohomail.jp` | `imap.zoho.jp` | `smtp.zoho.jp` |
| **Canada (CA)** | `mailadmin.zohocloud.ca` | `mx.zohocloud.ca`, `mx2.zohocloud.ca`, `mx3.zohocloud.ca` | `include:zohomail.ca` | `imap.zohocloud.ca` | `smtp.zohocloud.ca` |
| **Saudi Arabia (SA)** | `mailadmin.zoho.sa` | `mx.zoho.sa`, `mx2.zoho.sa`, `mx3.zoho.sa` | `include:zohomail.sa` | `imap.zoho.sa` | `smtp.zoho.sa` |
| **UK** | `mailadmin.zoho.uk` | `mx.zoho.uk`, `mx2.zoho.uk`, `mx3.zoho.uk` | `include:zohomail.uk` | `imap.zoho.uk` | `smtp.zoho.uk` |

> **Always prefer the exact values shown in the Zoho Mail Admin Console**, especially for SPF (`zohomail.<tld>` vs `zoho.<tld>`).

## Common DNS Provider Quirks

- **Cloudflare:**
  - Set `CNAME` records used for verification (`zbXXXXXXXX`) and custom webmail (`mail`) to **DNS only** (grey cloud), not Proxied (orange cloud).
  - Use `@` for the root domain in Name/Host fields.
- **Namecheap:**
  - Go to **Domain List** → **Manage** → **Advanced DNS**.
  - Scroll to **Mail Settings**, change the dropdown from `No Email Service` / `Email Forwarding` to **Custom MX**, and add the 3 Zoho MX records (`Host: @`, Priorities `10`, `20`, `50`, `TTL: Automatic`).
  - Under **Host Records**, add `TXT` records using `@` for root (`zoho-verification=...` and `v=spf1 ...`).
  - For DKIM and DMARC, enter **only the prefix** in the `Host` field (`zoho._domainkey` and `_dmarc`), NOT `zoho._domainkey.yourdomain.com`, because Namecheap automatically appends your domain.
- **GoDaddy:**
  - Use `@` for root domain records (`TXT`, `MX`), and enter only `zoho._domainkey` and `_dmarc` for DKIM/DMARC hosts.
- **AWS Route 53:**
  - Leave the record name blank for the root domain.
  - Put all 3 MX records inside a **single** MX record set, one per line:
    ```text
    10 mx.zoho.com
    20 mx2.zoho.com
    50 mx3.zoho.com
    ```
  - Wrap TXT values in double quotes (`"v=spf1 ..."`). For long DKIM keys (>255 chars), split into quoted chunks on the same line: `"v=DKIM1; k=rsa; p=MIIB..." "rest_of_key..."`.
