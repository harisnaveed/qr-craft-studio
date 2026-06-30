export default function LogoUpload({ logo, logoSize, onLogoChange, onSizeChange, onRemove }) {
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => onLogoChange(ev.target.result);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Center Logo</p>

      {!logo ? (
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-6 transition hover:border-violet-400 hover:bg-violet-50 dark:border-gray-600 dark:bg-gray-800/50 dark:hover:border-violet-500 dark:hover:bg-violet-950/30">
          <svg className="mb-2 h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs text-gray-500 dark:text-gray-400">Click to upload PNG, JPG, or SVG</span>
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>
      ) : (
        <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo preview" className="h-12 w-12 rounded-lg object-contain" />
            <button
              type="button"
              onClick={onRemove}
              className="cursor-pointer text-xs text-red-500 transition hover:text-red-600"
            >
              Remove logo
            </button>
          </div>

          <div>
            <label className="mb-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Logo size</span>
              <span>{logoSize}%</span>
            </label>
            <input
              type="range"
              min={10}
              max={35}
              value={logoSize}
              onChange={(e) => onSizeChange(Number(e.target.value))}
              className="w-full cursor-pointer accent-violet-600"
            />
          </div>
        </div>
      )}
    </div>
  );
}
