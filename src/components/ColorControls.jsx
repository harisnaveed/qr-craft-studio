import { COLOR_PRESETS } from "../constants";

export default function ColorControls({ fgColor, bgColor, onFgChange, onBgChange, onPreset }) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Colors</p>

      <div className="grid grid-cols-2 gap-3">
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
          <input
            type="color"
            value={fgColor}
            onChange={(e) => onFgChange(e.target.value)}
            className="h-8 w-8 cursor-pointer rounded-lg border-0 bg-transparent"
          />
          <span className="text-xs text-gray-600 dark:text-gray-400">Foreground</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
          <input
            type="color"
            value={bgColor}
            onChange={(e) => onBgChange(e.target.value)}
            className="h-8 w-8 cursor-pointer rounded-lg border-0 bg-transparent"
          />
          <span className="text-xs text-gray-600 dark:text-gray-400">Background</span>
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {COLOR_PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => onPreset(preset.fg, preset.bg)}
            title={preset.name}
            className="h-8 w-8 cursor-pointer rounded-lg border-2 border-gray-200 transition hover:scale-110 hover:border-violet-400 dark:border-gray-600"
            style={{ background: `linear-gradient(135deg, ${preset.fg} 50%, ${preset.bg} 50%)` }}
          />
        ))}
      </div>
    </div>
  );
}
