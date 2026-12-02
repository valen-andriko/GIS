import { useEffect, useMemo, useState } from "react";
import MapView from "./components/MapView";
import Legend from "./components/Legend";
import SearchBox from "./components/SearchBox";
import InfoCard from "./components/InfoCard";
import LayerPanel from "./components/LayerPanel";
import AboutModal from "./components/AboutModal";
import DownloadCsvButton from "./components/DownloadCsvButton";
import ViewToggle from "./components/ViewToggle";
import CalcBox from "./components/CalcBox";
import LanguageSwitch from "./components/LanguageSwitch";
import {
  computeScores,
  getRanges,
  DEFAULT_WEIGHTS,
  MIN_PLANTABLE_HA,
} from "./utils/score";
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
  const [mode, setMode] = useState("kecamatan"); // 'kecamatan' or 'cells'
  const [boundaries, setBoundaries] = useState(null);

  // kecamatan outlines (a static file); the map still works without them
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/kecamatan.geojson`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setBoundaries)
      .catch(() => setBoundaries(null));
  }, []);

  useEffect(() => {
    supabase.rpc("get_grid_hex").then(({ data, error }) => {
      if (error) setError(error.message);
      else setRawData(data);
    });
  }, []);

  // min and max over the cells that get a score (used for the score and its calculation)
  const ranges = useMemo(
    () => (rawData ? getRanges(rawData) : null),
    [rawData],
  );

  // min and max over all cells (used to color the single-criterion layers)
  const layerRanges = useMemo(
    () =>
      rawData
        ? getRanges(rawData, Object.keys(DEFAULT_WEIGHTS), false)
        : null,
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
        subtitle: a.lowSpace
          ? t("info.areaSubtitleLowSpace", { min: MIN_PLANTABLE_HA })
          : t("info.areaSubtitle", {
              rank: a.rank,
              total: areas.filter((x) => !x.lowSpace).length,
              cells: a.cellCount,
            }),
        lowSpace: a.lowSpace,
        bounds: a.bounds,
        values: a,
      };
    }

    const f = data.features.find((feat) => feat.properties.id === selected.id);
    if (!f) return null;
    return {
      title: t("info.cellTitle", { id: f.properties.id }),
      subtitle: t("info.cellSubtitle", { name: f.properties.kecamatan }),
      lowSpace: !f.properties.eligible,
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

  const changeMode = (m) => {
    setMode(m);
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
            mode={mode}
            areas={areas}
            boundaries={boundaries}
            onSelectKecamatan={(name) => select({ type: "kecamatan", name })}
            selected={selected}
            bounds={selectedInfo ? selectedInfo.bounds : null}
            moveKey={moveKey}
            layer={layer}
            ranges={layerRanges}
            weights={weights}
            onSelectCell={(id) => select({ type: "cell", id })}
          />
          <Legend
            layer={layer}
            ranges={layerRanges}
            hideOnMobile={!!selectedInfo}
          />

          <SearchBox
            areas={areas}
            selectedInfo={selectedInfo}
            onSelect={(name) => select({ type: "kecamatan", name })}
            onBack={goHome}
          />

          <div className="absolute right-[10px] top-24 z-[1000] flex flex-col items-end gap-2">
            <LanguageSwitch />
            {boundaries && <ViewToggle mode={mode} onChange={changeMode} />}
            <LayerPanel
              layer={layer}
              onLayerChange={setLayer}
              weights={weights}
              onWeightChange={(key, value) =>
                setWeights((prev) => ({ ...prev, [key]: value }))
              }
              onReset={reset}
            />
            <DownloadCsvButton areas={areas} weights={weights} />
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

          {showCalc && selectedInfo && !selectedInfo.lowSpace && view === "detail" && (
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
