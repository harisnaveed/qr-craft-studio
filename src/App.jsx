import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Header from "./components/Header";
import QrInput from "./components/QrInput";
import ColorControls from "./components/ColorControls";
import LogoUpload from "./components/LogoUpload";
import QrPreview from "./components/QrPreview";
import DownloadButton from "./components/DownloadButton";
import { useTheme } from "./hooks/useTheme";
import { DEFAULT_VALUE } from "./constants";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function App() {
  const canvasRef = useRef(null);
  const { theme, toggle } = useTheme();

  const [value, setValue] = useState(DEFAULT_VALUE);
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [logo, setLogo] = useState(null);
  const [logoSize, setLogoSize] = useState(20);

  const isEmpty = !value.trim();

  return (
    <div className="min-h-screen bg-gray-50 font-sans transition-colors dark:bg-gray-950">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 animate-pulse rounded-full bg-violet-400/10 blur-3xl dark:bg-violet-600/10" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 animate-pulse rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-600/10" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <Header theme={theme} onToggle={toggle} />
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
          >
            <QrInput value={value} onChange={setValue} />
            <ColorControls
              fgColor={fgColor}
              bgColor={bgColor}
              onFgChange={setFgColor}
              onBgChange={setBgColor}
              onPreset={(fg, bg) => {
                setFgColor(fg);
                setBgColor(bg);
              }}
            />
            <LogoUpload
              logo={logo}
              logoSize={logoSize}
              onLogoChange={setLogo}
              onSizeChange={setLogoSize}
              onRemove={() => setLogo(null)}
            />
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center gap-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:self-start dark:border-gray-800 dark:bg-gray-900"
          >
            <motion.div
              className="shrink-0"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <QrPreview
                canvasRef={canvasRef}
                value={value}
                fgColor={fgColor}
                bgColor={bgColor}
                logo={logo}
                logoSize={logoSize}
              />
            </motion.div>

            <DownloadButton canvasRef={canvasRef} disabled={isEmpty} />

            {isEmpty && (
              <p className="text-xs text-amber-500">Enter text or a URL to enable download</p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
