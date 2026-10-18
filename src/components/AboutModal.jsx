import { useState } from "react";

export default function AboutModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="About this map"
        className="h-9 w-9 rounded-full bg-white font-semibold shadow-md hover:bg-gray-50"
      >
        i
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/40 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between">
              <h2 className="text-lg font-semibold">About this map</h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded px-2 text-xl hover:bg-gray-100"
              >
                ×
              </button>
            </div>

            <h3 className="mt-2 text-sm font-semibold">Purpose</h3>
            <p className="text-sm text-gray-700">
              This map shows where trees should be planted first in Kota Bandung
              to reduce residents' exposure to air pollution.
            </p>

            <h3 className="mt-3 text-sm font-semibold">Method</h3>
            <p className="text-sm text-gray-700">
              The city is divided into grid cells. Each cell has four values:
              PM2.5, PM10, built-up area, and population density. Every value is
              converted to a 0–1 scale, multiplied by a weight, and added up (a
              weighted overlay). A higher score means a higher planting
              priority. The weights can be changed in "Layers & weights".
            </p>

            <h3 className="mt-3 text-sm font-semibold">Data</h3>
            <p className="text-sm text-gray-700">
              The data currently shown is mock data used for development. Real
              data sources will be listed here.
            </p>

            <h3 className="mt-3 text-sm font-semibold">Limitations</h3>
            <ul className="list-disc pl-5 text-sm text-gray-700">
              <li>
                Pollution data is coarse and not verified against ground
                sensors.
              </li>
              <li>
                Population density counts residents, not daytime population.
              </li>
              <li>
                Layers with different resolutions were resampled to one grid.
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
