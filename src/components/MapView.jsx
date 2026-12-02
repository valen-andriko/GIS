import { useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  ZoomControl,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { getColor, LOW_SPACE_COLOR } from "../utils/score";

const BANDUNG_CENTER = [-6.9175, 107.6191];

// Moves the map only when the selection changes (not when weights change)
function MapMover({ moveKey, bounds }) {
  const map = useMap();
  const boundsRef = useRef(bounds);
  boundsRef.current = bounds;

  useEffect(() => {
    if (boundsRef.current) {
      map.flyToBounds(boundsRef.current, { padding: [80, 80], maxZoom: 14 });
    } else {
      map.flyTo(BANDUNG_CENTER, 12);
    }
  }, [moveKey, map]);

  return null;
}

export default function MapView({
  data,
  mode,
  areas,
  boundaries,
  onSelectKecamatan,
  selected,
  bounds,
  moveKey,
  layer,
  ranges,
  weights,
  onSelectCell,
}) {
  // value between 0 and 1 that decides the color of a cell
  const valueOf = (feature) => {
    if (layer === "score") return feature.properties.score;
    const { min, max } = ranges[layer];
    return (feature.properties[layer] - min) / (max - min || 1);
  };

  const areaByName = {};
  areas.forEach((a) => {
    areaByName[a.name] = a;
  });

  // kecamatan view: the color comes from the kecamatan average
  const kecValueOf = (area) => {
    if (layer === "score") return area.score;
    const { min, max } = ranges[layer];
    return (area[layer] - min) / (max - min || 1);
  };

  const kecStyle = (feature) => {
    const name = feature.properties.name;
    const area = areaByName[name];
    const chosen = selected?.type === "kecamatan" && selected.name === name;
    if (!area) {
      return { fillColor: LOW_SPACE_COLOR, fillOpacity: 0.3, color: "#4d4d4d", weight: 1 };
    }
    const noScore = layer === "score" && area.lowSpace;
    return {
      fillColor: noScore ? LOW_SPACE_COLOR : getColor(kecValueOf(area)),
      fillOpacity: selected ? (chosen ? 0.85 : 0.35) : 0.75,
      color: chosen ? "#111111" : "#333333",
      weight: chosen ? 3 : 1.2,
    };
  };

  const onEachKecamatan = (feature, layerObj) => {
    const name = feature.properties.name;
    layerObj.bindTooltip(name, { sticky: true });
    layerObj.on("click", () => onSelectKecamatan(name));
  };

  // thin outline drawn over the cells so kecamatan stay visible in cell view
  const outlineStyle = () => ({
    fill: false,
    color: "#111111",
    weight: 1.5,
    opacity: 0.8,
  });

  const isSelected = (feature) => {
    if (!selected) return false;
    if (selected.type === "kecamatan") {
      return feature.properties.kecamatan === selected.name;
    }
    return feature.properties.id === selected.id;
  };

  const style = (feature) => {
    const chosen = isSelected(feature);
    // cells with too little plantable land have no score: grey on the score layer
    const noScore = layer === "score" && !feature.properties.eligible;
    return {
      fillColor: noScore ? LOW_SPACE_COLOR : getColor(valueOf(feature)),
      fillOpacity: selected ? (chosen ? 0.85 : 0.25) : 0.7,
      color: chosen ? "#111111" : "#4d4d4d",
      weight: chosen ? 1.5 : 0.8,
    };
  };

  const onEachFeature = (feature, layerObj) => {
    layerObj.on("click", () => onSelectCell(feature.properties.id));
  };

  // the key makes the grid redraw when the layer, weights or selection change
  const geoKey = `${mode}-${layer}-${JSON.stringify(weights)}-${moveKey}`;

  return (
    <MapContainer
      center={BANDUNG_CENTER}
      zoom={12}
      zoomControl={false}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ZoomControl position="topright" />
      {mode === "kecamatan" && boundaries ? (
        <GeoJSON
          key={`kec-${geoKey}`}
          data={boundaries}
          style={kecStyle}
          onEachFeature={onEachKecamatan}
        />
      ) : (
        <>
          <GeoJSON
            key={`cells-${geoKey}`}
            data={data}
            style={style}
            onEachFeature={onEachFeature}
          />
          {boundaries && (
            <GeoJSON
              key="outline"
              data={boundaries}
              style={outlineStyle}
              interactive={false}
            />
          )}
        </>
      )}
      <MapMover moveKey={moveKey} bounds={bounds} />
    </MapContainer>
  );
}
