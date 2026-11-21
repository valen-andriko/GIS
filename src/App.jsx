import { useEffect, useMemo, useState } from "react";
import MapView from "./components/MapView";
import Legend from "./components/Legend";
import SearchBox from "./components/SearchBox";
import InfoCard from "./components/InfoCard";
import LayerPanel from "./components/LayerPanel";
import AboutModal from "./components/AboutModal";
import CalcBox from "./components/CalcBox";
import LanguageSwitch from "./components/LanguageSwitch";
import { computeScores, getRanges, DEFAULT_WEIGHTS } from "./utils/score";
import { buildAreas, getBounds } from "./utils/areas";
import { supabase } from "./lib/supabase";
import { useLang } from "./i18n/context";

export default function App() {
  const { t } = useLang();
  const [rawData, setRawData] = useState(null);
  const [error, setError] = useState(null);
  const [weights, setWeights] = useState(DEFAULT_WEIGHTS);
  const [layer, setLayer] = useState("score");
  const [selected, setSelected] = useState(null); // null, kecamatan, or cell
  const [view, setView] = useState("summary"); // 'summary' or 'detail'
  const [showCalc, setShowCalc] = useState(false);

  useEffect(() => {
    supabase.rpc("get_grid").then(({ data, error }) => {
      if (error) setError(error.message);
      else setRawData(data);
    });
  }, []);

  const ranges = useMemo(
    () => (rawData ? getRanges(rawData) : null),
    [rawData],
  );

  const data = useMemo(
    () => (rawData ? computeScores(rawData, weights) : null),
    [rawData, weights],
  );

  const areas = useMemo(() => (data ? buildAreas(data) : []), [data]);

  const selectedInfo = useMemo(() => {
    if (!selected || !data) return null;

    if (selected.type === "kecamatan") {
      const a = areas.find((area) => area.name === selected.name);
      if (!a) return null;
      return {
        title: a.name,
        subtitle: t("info.areaSubtitle", {
          rank: a.rank,
          total: areas.length,
          cells: a.cellCount,
        }),
        bounds: a.bounds,
        values: a,
      };
    }

    const f = data.features.find((feat) => feat.properties.id === selected.id);
    if (!f) return null;
    return {
      title: t("info.cellTitle", { id: f.properties.id }),
      subtitle: t("info.cellSubtitle", { name: f.properties.kecamatan }),
      bounds: getBounds([f]),
      values: f.properties,
    };
  }, [selected, data, areas, t]);

  const moveKey = selected
    ? `${selected.type}-${selected.name ?? selected.id}`
    : "none";

  const select = (sel) => {
    setSelected(sel);
    setView("summary");
    setShowCalc(false);
  };

  const goHome = () => {
    setSelected(null);
    setShowCalc(false);
  };

  const reset = () => {
    setWeights(DEFAULT_WEIGHTS);
    setLayer("score");
  };

  return (
    <div className="relative h-screen w-screen">
      {error && (
        <div className="absolute inset-0 z-[2000] flex items-center justify-center bg-white">
          {error}
        </div>
      )}
      {!data && !error && (
        <div className="absolute inset-0 z-[2000] flex items-center justify-center bg-white">
          {t("app.loading")}
        </div>
      )}
      {data && (
        <>
          <MapView
            data={data}
            selected={selected}
            bounds={selectedInfo ? selectedInfo.bounds : null}
            moveKey={moveKey}
            layer={layer}
            ranges={ranges}
            weights={weights}
            onSelectCell={(id) => select({ type: "cell", id })}
          />
          <Legend layer={layer} ranges={ranges} hideOnMobile={!!selectedInfo} />

          <SearchBox
            areas={areas}
            selectedInfo={selectedInfo}
            onSelect={(name) => select({ type: "kecamatan", name })}
            onBack={goHome}
          />

          <div className="absolute right-[10px] top-24 z-[1000] flex flex-col items-end gap-2">
            <LanguageSwitch />
            <LayerPanel
              layer={layer}
              onLayerChange={setLayer}
              weights={weights}
              onWeightChange={(key, value) =>
                setWeights((prev) => ({ ...prev, [key]: value }))
              }
              onReset={reset}
            />
            <AboutModal />
          </div>

          <InfoCard
            info={selectedInfo}
            view={view}
            onDetail={() => setView("detail")}
            onBack={() => {
              setView("summary");
              setShowCalc(false);
            }}
            onCalc={() => setShowCalc((s) => !s)}
          />

          {showCalc && selectedInfo && view === "detail" && (
            <CalcBox
              info={selectedInfo}
              weights={weights}
              ranges={ranges}
              onClose={() => setShowCalc(false)}
            />
          )}
        </>
      )}
    </div>
  );
}
