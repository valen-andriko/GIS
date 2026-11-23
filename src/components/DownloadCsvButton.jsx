import { useLang } from "../i18n/context";
import { downloadCsv } from "../utils/exportCsv";

export default function DownloadCsvButton({ areas, weights }) {
  const { t } = useLang();

  return (
    <button
      onClick={() => downloadCsv(areas, weights, t)}
      className="rounded-lg bg-white px-3 py-2 text-sm font-medium shadow-md hover:bg-gray-50"
    >
      {t("export.csv")}
    </button>
  );
}
