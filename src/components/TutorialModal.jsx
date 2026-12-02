import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../i18n/context";
import { COLOR_CLASSES, LOW_SPACE_COLOR } from "../utils/score";
import LanguageSwitch from "./LanguageSwitch";

// One entry per tutorial page. Texts are in src/i18n/translations.js ("tutorial.*")
const STEPS = [
  { key: "welcome", icon: "🌳" },
  { key: "colors", icon: "🎨" },
  { key: "pick", icon: "👆" },
  { key: "layers", icon: "🎚️" },
  { key: "tools", icon: "🧰" },
];

export default function TutorialModal({ open, onOpen, onClose }) {
  const { t } = useLang();
  const [step, setStep] = useState(0);

  // Esc closes the tutorial
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <>
      <button
        onClick={() => {
          setStep(0);
          onOpen();
        }}
        aria-label={t("tutorial.button")}
        title={t("tutorial.button")}
        className="h-9 w-9 rounded-full bg-white font-semibold shadow-md hover:bg-gray-50"
      >
        ?
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/40 p-4"
            onClick={onClose}
          >
            <div
              className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <LanguageSwitch />
                <button
                  onClick={onClose}
                  aria-label={t("common.close")}
                  className="rounded px-2 text-xl hover:bg-gray-100"
                >
                  ×
                </button>
              </div>

              <div className="text-center">
                <div className="text-5xl">{current.icon}</div>
                <p className="mt-1 text-xs text-gray-500">
                  {t("tutorial.step", {
                    current: step + 1,
                    total: STEPS.length,
                  })}
                </p>
                <h2 className="mt-1 text-lg font-semibold">
                  {t(`tutorial.${current.key}.title`)}
                </h2>
                <p className="mt-2 text-sm text-gray-700">
                  {t(`tutorial.${current.key}.text`)}
                </p>
              </div>

              {current.key === "colors" && (
                <div className="mt-4 space-y-1">
                  {COLOR_CLASSES.map((c) => (
                    <div
                      key={c.key}
                      className="flex items-center gap-2 text-xs"
                    >
                      <span
                        className="inline-block h-3 w-8 rounded-sm"
                        style={{ backgroundColor: c.color }}
                      />
                      {t(`class.${c.key}`)}
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className="inline-block h-3 w-8 rounded-sm"
                      style={{ backgroundColor: LOW_SPACE_COLOR }}
                    />
                    {t("tutorial.colors.grey")}
                  </div>
                </div>
              )}

              <div className="mt-5 flex justify-center gap-1.5">
                {STEPS.map((s, i) => (
                  <button
                    key={s.key}
                    onClick={() => setStep(i)}
                    aria-label={`${i + 1}`}
                    className={`h-2 w-2 rounded-full ${
                      i === step ? "bg-gray-800" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                {step === 0 ? (
                  <button
                    onClick={onClose}
                    className="text-sm text-gray-500 hover:underline"
                  >
                    {t("tutorial.skip")}
                  </button>
                ) : (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="rounded border px-3 py-1.5 text-sm hover:bg-gray-50"
                  >
                    {t("common.back")}
                  </button>
                )}

                {isLast ? (
                  <button
                    onClick={onClose}
                    className="rounded bg-gray-800 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-700"
                  >
                    {t("tutorial.start")}
                  </button>
                ) : (
                  <button
                    onClick={() => setStep(step + 1)}
                    className="rounded bg-gray-800 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-700"
                  >
                    {t("tutorial.next")}
                  </button>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
