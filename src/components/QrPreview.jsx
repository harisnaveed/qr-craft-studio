import { QRCodeCanvas } from "qrcode.react";
import { QR_SIZE, PREVIEW_SIZE } from "../constants";

export default function QrPreview({ canvasRef, value, fgColor, bgColor, logo, logoSize }) {
  const logoPx = Math.round((QR_SIZE * logoSize) / 100);

  const imageSettings = logo
    ? {
        src: logo,
        height: logoPx,
        width: logoPx,
        excavate: true,
      }
    : undefined;

  return (
    <div className="flex shrink-0 flex-col items-center">
      <div
        className="shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-700 dark:bg-gray-800"
        style={{ width: PREVIEW_SIZE + 24, height: PREVIEW_SIZE + 24 }}
      >
        <QRCodeCanvas
          ref={canvasRef}
          value={value || " "}
          size={QR_SIZE}
          bgColor={bgColor}
          fgColor={fgColor}
          level={logo ? "H" : "M"}
          includeMargin
          imageSettings={imageSettings}
          className="block shrink-0 rounded-lg"
          style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
        />
      </div>
      <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        Preview · Download: {QR_SIZE}×{QR_SIZE}px
      </p>
    </div>
  );
}
