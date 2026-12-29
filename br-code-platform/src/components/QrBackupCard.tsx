"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { DownloadSimple, Printer, QrCode } from "@phosphor-icons/react";

export function QrBackupCard({
  brId,
  name,
  profession,
  avatarUrl,
  statusLabel,
  profileUrl,
}: {
  brId: string;
  name: string;
  profession: string;
  avatarUrl: string;
  statusLabel: string;
  profileUrl: string;
}) {
  const [qrUrl, setQrUrl] = useState<string>("");
  const [cardUrl, setCardUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(profileUrl, {
      width: 360,
      margin: 2,
      color: { dark: "#06132B", light: "#FFFFFF" },
    })
      .then((url) => {
        if (!active) return;
        setQrUrl(url);

        // Render full downloadable BR Verification Card PNG on canvas
        const canvas = document.createElement("canvas");
        canvas.width = 720;
        canvas.height = 420;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Navy card background
        const grad = ctx.createLinearGradient(0, 0, 720, 420);
        grad.addColorStop(0, "#06132B");
        grad.addColorStop(1, "#0A2A6E");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 720, 420);

        ctx.fillStyle = "#8FBAFF";
        ctx.font = "bold 16px monospace";
        ctx.fillText("BR CARD", 40, 56);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 34px sans-serif";
        ctx.fillText(name.slice(0, 26), 40, 128);

        ctx.fillStyle = "#E8F1FF";
        ctx.font = "18px sans-serif";
        ctx.fillText(profession.slice(0, 38), 40, 162);

        ctx.fillStyle = "#2F7BFF";
        ctx.font = "bold 28px monospace";
        ctx.fillText(brId, 40, 232);

        ctx.fillStyle = "rgba(255,255,255,0.16)";
        ctx.fillRect(40, 270, 180, 38);
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 14px sans-serif";
        ctx.fillText(statusLabel.toUpperCase(), 58, 294);

        ctx.fillStyle = "rgba(232,241,255,0.7)";
        ctx.font = "14px sans-serif";
        ctx.fillText("Scan your BR Card or upload portrait to verify.", 40, 372);

        const qrImg = new Image();
        qrImg.onload = () => {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(488, 96, 192, 192);
          ctx.drawImage(qrImg, 496, 104, 176, 176);

          const pImg = new Image();
          pImg.crossOrigin = "anonymous";
          pImg.onload = () => {
            ctx.save();
            ctx.beginPath();
            ctx.roundRect(40, 318, 0, 0, 0);
            ctx.restore();
            setCardUrl(canvas.toDataURL("image/png"));
          };
          pImg.onerror = () => setCardUrl(canvas.toDataURL("image/png"));
          pImg.src = avatarUrl;
          setCardUrl(canvas.toDataURL("image/png"));
        };
        qrImg.src = url;
      })
      .catch(() => setQrUrl(""));

    return () => {
      active = false;
    };
  }, [profileUrl, brId, name, profession, avatarUrl, statusLabel]);

  return (
    <div className="rounded-3xl border border-navy-950/10 bg-white p-6 text-center shadow-sm">
      <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
        <QrCode size={15} weight="regular" />
        <span>BR Card</span>
      </div>
      <div className="mx-auto mt-4 flex h-44 w-44 items-center justify-center rounded-2xl border border-navy-950/10 bg-surface p-2">
        {qrUrl ? (
          <img
            src={qrUrl}
            alt={`QR code for ${name} (${brId})`}
            className="h-full w-full rounded-xl"
          />
        ) : (
          <div className="h-36 w-36 animate-pulse rounded-xl bg-surface-muted" />
        )}
      </div>
      <p className="mt-3 font-mono text-xs font-bold text-navy-950">{brId}</p>
      <div className="mt-4 flex flex-col gap-2 no-print">
        {(cardUrl || qrUrl) && (
          <a
            href={cardUrl || qrUrl}
            download={`${brId}-verification-card.png`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-5 text-xs font-semibold text-white hover:bg-navy-800"
          >
            <DownloadSimple size={15} weight="regular" />
            Download BR Card (PNG)
          </a>
        )}
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-navy-950/15 bg-white px-5 text-xs font-semibold text-navy-950 hover:bg-surface-muted"
        >
          <Printer size={15} weight="regular" />
          Print / Save PDF
        </button>
      </div>
    </div>
  );
}
