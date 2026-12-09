import { useEffect, useMemo, useState } from "react";
import MapView from "./components/MapView";
import Legend from "./components/Legend";
import SearchBox from "./components/SearchBox";
import InfoCard from "./components/InfoCard";
import LayerPanel from "./components/LayerPanel";
import AboutModal from "./components/AboutModal";
import TourOverlay from "./components/TourOverlay";
import ViewToggle from "./components/ViewToggle";
import DownloadCsvButton from "./components/DownloadCsvButton";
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
  const [selected, setSelected] = useState(null); // null, a kecamatan { type, name } or a cell { type, id }
  const [view, setView] = useState("summary"); // 'summary' or 'detail'
  const [showCalc, setShowCalc] = useState(false);
  const [boundaries, setBoundaries] = useState(null);
  const [mode, setMode] = useState("kecamatan"); // map view: 'kecamatan' or 'cells'
  const [showTutorial, setShowTutorial] = useState(true); // the tour opens when the page loads
  const [resetCount, setResetCount] = useState(0); // makes the map fly back home on Reset
  const [cardHeight, setCardHeight] = useState(0); // height of the info card (0 = no card)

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

    // a single cell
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

  // the map moves when this value changes (a new selection, or a Reset)
  const moveKey = selected
    ? `${selected.type}-${selected.name ?? selected.id}`
    : `none-${resetCount}`;

  const select = (name) => {
    setSelected({ type: "kecamatan", name });
    setView("summary");
    setShowCalc(false);
  };

  const selectCell = (id) => {
    setSelected({ type: "cell", id });
    setView("summary");
    setShowCalc(false);
  };

  // Switching between kecamatan and cells clears the selection,
  // because a kecamatan or a cell from the other view no longer fits.
  const changeMode = (m) => {
    setMode(m);
    setSelected(null);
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
    setMode("kecamatan"); // the tour points at a kecamatan on the map
    setSelected(null);
    setView("summary");
    setShowCalc(false);
    setResetCount((c) => c + 1);
    setShowTutorial(true);
  };

  // Moving one weight slider rescales the other two so the three always add up to 1.
  const changeWeight = (key, value) =>
    setWeights((prev) => {
      const others = Object.keys(prev).filter((k) => k !== key);
      const rest = 1 - value;
      const otherSum = others.reduce((sum, k) => sum + prev[k], 0);
      const next = { ...prev, [key]: value };
      others.forEach((k) => {
        next[k] = otherSum > 0 ? (prev[k] / otherSum) * rest : rest / others.length;
      });
      return next;
    });

  // Back to the starting state of the map (weights, layer, selection, zoom).
  // The tour is not touched, so it does not open again.
  const reset = () => {
    setWeights(DEFAULT_WEIGHTS);
    setLayer("score");
    setMode("kecamatan");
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
            data={data}
            mode={mode}
            areas={areas}
            boundaries={boundaries}
            onSelectKecamatan={select}
            onSelectCell={selectCell}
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

          {/* The tools on the right never grow into the info card: when space
              is short, this column scrolls instead. */}
          <div
            className="absolute right-[6px] top-[92px] z-[1000] flex flex-col items-end gap-2 overflow-y-auto p-1 [&>*]:shrink-0"
            style={{
              maxHeight: `calc(100dvh - ${cardHeight ? cardHeight + 132 : 112}px)`,
            }}
          >
            <LanguageSwitch />
            {boundaries && <ViewToggle mode={mode} onChange={changeMode} />}
            <div data-tour="layers">
              <LayerPanel
                layer={layer}
                onLayerChange={setLayer}
                weights={weights}
                onWeightChange={changeWeight}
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
            onHeightChange={setCardHeight}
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
