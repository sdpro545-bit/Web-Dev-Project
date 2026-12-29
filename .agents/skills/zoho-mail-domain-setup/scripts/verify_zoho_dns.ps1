<#
.SYNOPSIS
    Verifies live DNS records for a Zoho Mail custom domain setup.
.DESCRIPTION
    Checks MX, SPF, DKIM, DMARC, and optional Zoho verification/custom mail CNAME records
    for a given domain using Windows Resolve-DnsName.
.PARAMETER Domain
    The custom domain to check (e.g., example.com).
.PARAMETER DkimSelector
    The DKIM selector configured in Zoho Mail (default: zoho).
.PARAMETER Region
    The Zoho region suffix (e.g., com, eu, in, com.au, jp, zohocloud.ca, sa, uk). Default: com.
.PARAMETER DnsServer
    Optional DNS server to query (default: 1.1.1.1).
.EXAMPLE
    .\verify_zoho_dns.ps1 -Domain "example.com" -DkimSelector "zoho" -Region "com"
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$Domain,

    [string]$DkimSelector = "zoho",

    [string]$Region = "com",

    [string]$DnsServer = "1.1.1.1"
)

$ErrorActionPreference = "SilentlyContinue"
$Domain = $Domain.Trim().TrimEnd('.')

function Write-CheckResult {
    param(
        [string]$Check,
        [string]$Status,
        [string]$Details
    )
    $color = switch ($Status) {
        "PASS" { "Green" }
        "WARN" { "Yellow" }
        "FAIL" { "Red" }
        default { "White" }
    }
    Write-Host ("[{0,-4}] {1,-16} : {2}" -f $Status, $Check, $Details) -ForegroundColor $color
}

Write-Host "`n=== Zoho Mail DNS Verification for $Domain (Region: $Region, DNS: $DnsServer) ===" -ForegroundColor Cyan

# 1. MX Records
$mxRecords = Resolve-DnsName -Name $Domain -Type MX -Server $DnsServer | Where-Object { $_.QueryType -eq 'MX' }
if (-not $mxRecords) {
    Write-CheckResult "MX Records" "FAIL" "No MX records found for $Domain."
} else {
    $expectedSuffix = "zoho.$Region"
    $nonZoho = $mxRecords | Where-Object { $_.NameExchange -notlike "*$expectedSuffix*" }
    $mxSummary = ($mxRecords | Sort-Object Preference | ForEach-Object { "$($_.Preference) $($_.NameExchange)" }) -join ", "
    if ($nonZoho) {
        Write-CheckResult "MX Records" "WARN" "Found non-Zoho or mismatched-region MX records: $mxSummary"
    } elseif ($mxRecords.Count -lt 2) {
        Write-CheckResult "MX Records" "WARN" "Expected 3 Zoho MX records (10, 20, 50); found: $mxSummary"
    } else {
        Write-CheckResult "MX Records" "PASS" $mxSummary
    }
}

# 2. Root TXT (SPF & Zoho Verification)
$rootTxt = Resolve-DnsName -Name $Domain -Type TXT -Server $DnsServer | Where-Object { $_.QueryType -eq 'TXT' }
$txtStrings = $rootTxt | ForEach-Object { ($_.Strings -join "") }

$spfRecords = @($txtStrings | Where-Object { $_ -match "^v=spf1\b" })
if (-not $spfRecords) {
    Write-CheckResult "SPF Record" "FAIL" "No v=spf1 TXT record found on $Domain."
} elseif ($spfRecords.Count -gt 1) {
    Write-CheckResult "SPF Record" "FAIL" "Multiple SPF records found (RFC violation). Merge into one: $($spfRecords -join ' | ')"
} else {
    $spf = $spfRecords[0]
    if ($spf -match "zoho") {
        Write-CheckResult "SPF Record" "PASS" $spf
    } else {
        Write-CheckResult "SPF Record" "WARN" "SPF record exists but does not include Zoho: $spf"
    }
}

$zohoVerify = $txtStrings | Where-Object { $_ -match "zoho-verification=" }
if ($zohoVerify) {
    Write-CheckResult "Domain Verify" "PASS" ($zohoVerify -join ", ")
} else {
    Write-CheckResult "Domain Verify" "INFO" "No zoho-verification TXT record at root (ok if verified via CNAME/HTML)."
}

# 3. DKIM Record
$dkimHost = "$DkimSelector._domainkey.$Domain"
$dkimTxt = Resolve-DnsName -Name $dkimHost -Type TXT -Server $DnsServer | Where-Object { $_.QueryType -eq 'TXT' }
$dkimStrings = $dkimTxt | ForEach-Object { ($_.Strings -join "") }
$dkimMatch = @($dkimStrings | Where-Object { $_ -match "v=DKIM1" -or $_ -match "p=" })
if ($dkimMatch) {
    $preview = $dkimMatch[0]
    if ($preview.Length -gt 65) { $preview = $preview.Substring(0, 65) + "..." }
    Write-CheckResult "DKIM ($DkimSelector)" "PASS" "$dkimHost -> $preview"
} else {
    Write-CheckResult "DKIM ($DkimSelector)" "FAIL" "No DKIM TXT record found at $dkimHost."
}

# 4. DMARC Record
$dmarcHost = "_dmarc.$Domain"
$dmarcTxt = Resolve-DnsName -Name $dmarcHost -Type TXT -Server $DnsServer | Where-Object { $_.QueryType -eq 'TXT' }
$dmarcStrings = $dmarcTxt | ForEach-Object { ($_.Strings -join "") }
$dmarcMatch = @($dmarcStrings | Where-Object { $_ -match "^v=DMARC1\b" })
if ($dmarcMatch) {
    Write-CheckResult "DMARC" "PASS" $dmarcMatch[0]
} else {
    Write-CheckResult "DMARC" "WARN" "No DMARC TXT record found at $dmarcHost (recommended: v=DMARC1; p=none; ...)."
}

# 5. Optional Custom Webmail CNAME
$mailCname = Resolve-DnsName -Name "mail.$Domain" -Type CNAME -Server $DnsServer | Where-Object { $_.QueryType -eq 'CNAME' }
if ($mailCname) {
    Write-CheckResult "Custom URL" "PASS" "mail.$Domain -> $($mailCname.NameHost)"
} else {
    Write-CheckResult "Custom URL" "INFO" "No CNAME at mail.$Domain (optional; paid plans only)."
}

Write-Host ""
