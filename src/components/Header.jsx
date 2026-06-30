import ThemeToggle from "./ThemeToggle";

export default function Header({ theme, onToggle }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          QR Craft Studio
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Create, customize & download — 1000×1000px
        </p>
      </div>
      <ThemeToggle theme={theme} onToggle={onToggle} />
    </header>
  );
}
