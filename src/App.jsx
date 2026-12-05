import { useEffect, useMemo, useState } from "react";
import MapView from "./components/MapView";
import Legend from "./components/Legend";
import SearchBox from "./components/SearchBox";
import InfoCard from "./components/InfoCard";
import LayerPanel from "./components/LayerPanel";
import AboutModal from "./components/AboutModal";
import TourOverlay from "./components/TourOverlay";
import DownloadCsvButton from "./components/DownloadCsvButton";
import CalcBox from "./components/CalcBox";
import LanguageSwitch from "./components/LanguageSwitch";
import {
  computeScores,
  getRanges,
  DEFAULT_WEIGHTS,
  MIN_PLANTABLE_HA,
} from "./utils/score";
import { buildAreas } from "./utils/areas";
import { supabase } from "./lib/supabase";
import { useLang } from "./i18n/context";

export default function App() {
  const { t } = useLang();
  const [rawData, setRawData] = useState(null);
  const [error, setError] = useState(null);
  const [weights, setWeights] = useState(DEFAULT_WEIGHTS);
  const [layer, setLayer] = useState("score");
  const [selected, setSelected] = useState(null); // null, or { name } of a kecamatan
  const [view, setView] = useState("summary"); // 'summary' or 'detail'
  const [showCalc, setShowCalc] = useState(false);
  const [boundaries, setBoundaries] = useState(null);
  const [showTutorial, setShowTutorial] = useState(true); // the tour opens when the page loads
  const [resetCount, setResetCount] = useState(0); // makes the map fly back home on Reset

  // kecamatan boundaries (a static file)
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
      rawData ? getRanges(rawData, Object.keys(DEFAULT_WEIGHTS), false) : null,
    [rawData],
  );

  const data = useMemo(
    () => (rawData ? computeScores(rawData, weights) : null),
    [rawData, weights],
  );

  const areas = useMemo(() => (data ? buildAreas(data) : []), [data]);

  const selectedInfo = useMemo(() => {
    if (!selected || !data) return null;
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
  }, [selected, data, areas, t]);

  // the map moves when this value changes (a new selection, or a Reset)
  const moveKey = selected
    ? `kecamatan-${selected.name}`
    : `none-${resetCount}`;

  const select = (name) => {
    setSelected({ name });
    setView("summary");
    setShowCalc(false);
  };

  const goHome = () => {
    setSelected(null);
    setShowCalc(false);
  };

  // Plays the tour from the start: closes the info card and brings the map
  // back home first, so the search box is there to point at.
  const startTour = () => {
    setSelected(null);
    setView("summary");
    setShowCalc(false);
    setResetCount((c) => c + 1);
    setShowTutorial(true);
  };

  // Back to the starting state of the map (weights, layer, selection, zoom).
  // The tour is not touched, so it does not open again.
  const reset = () => {
    setWeights(DEFAULT_WEIGHTS);
    setLayer("score");
    setSelected(null);
    setView("summary");
    setShowCalc(false);
    setResetCount((c) => c + 1);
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
            areas={areas}
            boundaries={boundaries}
            onSelectKecamatan={select}
            selected={selected}
            bounds={selectedInfo ? selectedInfo.bounds : null}
            moveKey={moveKey}
            layer={layer}
            ranges={layerRanges}
            weights={weights}
          />
          <Legend
            layer={layer}
            ranges={layerRanges}
            hideOnMobile={!!selectedInfo}
          />

          <SearchBox
            areas={areas}
            selectedInfo={selectedInfo}
            onSelect={select}
            onBack={goHome}
          />

          <div className="absolute right-[10px] top-24 z-[1000] flex flex-col items-end gap-2">
            <LanguageSwitch />
            <div data-tour="layers">
              <LayerPanel
                layer={layer}
                onLayerChange={setLayer}
                weights={weights}
                onWeightChange={(key, value) =>
                  setWeights((prev) => ({ ...prev, [key]: value }))
                }
                onReset={reset}
              />
            </div>
            <div data-tour="export">
              <DownloadCsvButton areas={areas} weights={weights} />
            </div>
            <div data-tour="help" className="flex gap-2">
              <TourOverlay
                open={showTutorial}
                onOpen={startTour}
                onClose={() => setShowTutorial(false)}
              />
              <AboutModal />
            </div>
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

          {showCalc &&
            selectedInfo &&
            !selectedInfo.lowSpace &&
            view === "detail" && (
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
