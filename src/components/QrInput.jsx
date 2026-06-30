export default function QrInput({ value, onChange }) {
  return (
    <div>
      <label
        htmlFor="qr-value"
        className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        Text or URL
      </label>
      <textarea
        id="qr-value"
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter text, URL, or any data..."
        className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:border-violet-400"
      />
    </div>
  );
}
