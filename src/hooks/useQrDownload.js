export function downloadQr(canvasRef, format = "png") {
  const canvas = canvasRef.current;
  if (!canvas) return;

  const isJpg = format === "jpg";
  const mime = isJpg ? "image/jpeg" : "image/png";
  const ext = isJpg ? "jpg" : "png";
  const dataUrl = canvas.toDataURL(mime, isJpg ? 0.92 : undefined);

  const link = document.createElement("a");
  link.download = `qr-code.${ext}`;
  link.href = dataUrl;
  link.click();
}
