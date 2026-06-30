import { downloadQr } from "../hooks/useQrDownload";

export default function DownloadButton({ canvasRef, disabled }) {
  const handleDownload = (format) => {
    if (!disabled) downloadQr(canvasRef, format);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        disabled={disabled}
        onClick={() => handleDownload("png")}
        className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download PNG
      </button>

      <button
        type="button"
        disabled={disabled}
        onClick={() => handleDownload("jpg")}
        className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-violet-600 px-5 py-3 text-sm font-medium text-violet-600 transition hover:bg-violet-50 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 dark:text-violet-400 dark:hover:bg-violet-950/30"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download JPG
      </button>
    </div>
  );
}
