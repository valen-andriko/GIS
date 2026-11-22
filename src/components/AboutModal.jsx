import { useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "../i18n/context";
import { MIN_PLANTABLE_HA } from "../utils/score";

const LIMITS = [
  "limit1",
  "limit2",
  "limit3",
  "limit4",
  "limit5",
  "limit6",
  "limit7",
];

export default function AboutModal() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={t("about.button")}
        className="h-9 w-9 rounded-full bg-white font-semibold shadow-md hover:bg-gray-50"
      >
        i
      </button>

      {open &&
        createPortal(
        <div
          className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between">
              <h2 className="text-lg font-semibold">{t("about.title")}</h2>
              <button
                onClick={() => setOpen(false)}
                aria-label={t("common.close")}
                className="rounded px-2 text-xl hover:bg-gray-100"
              >
                ×
              </button>
            </div>

            <h3 className="mt-2 text-sm font-semibold">
              {t("about.purposeTitle")}
            </h3>
            <p className="text-sm text-gray-700">{t("about.purpose")}</p>

            <h3 className="mt-3 text-sm font-semibold">
              {t("about.methodTitle")}
            </h3>
            <p className="text-sm text-gray-700">
              {t("about.method", { min: MIN_PLANTABLE_HA })}
            </p>

            <h3 className="mt-3 text-sm font-semibold">
              {t("about.dataTitle")}
            </h3>
            <p className="text-sm text-gray-700">{t("about.data")}</p>

            <h3 className="mt-3 text-sm font-semibold">
              {t("about.limitTitle")}
            </h3>
            <ul className="list-disc pl-5 text-sm text-gray-700">
              {LIMITS.map((key) => (
                <li key={key}>{t(`about.${key}`, { min: MIN_PLANTABLE_HA })}</li>
              ))}
            </ul>
          </div>
        </div>,
        document.body,
        )}
    </>
  );
}
