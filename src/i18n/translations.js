export const translations = {
  en: {
    "app.loading": "Loading map data...",
    "common.back": "Back",
    "common.close": "Close",

    "search.title": "Where should trees be planted first?",
    "search.subtitle": "Kota Bandung · search a kecamatan",
    "search.placeholder": "Search a kecamatan...",
    "search.top": "Top {count} priority areas",
    "search.none": "No results found",

    "info.areaSubtitle":
      "Kecamatan · rank {rank} of {total} · average of {cells} cells",
    "info.cellTitle": "Cell #{id}",
    "info.cellSubtitle": "Kecamatan {name}",
    "info.priority": "Priority: {label} ({score})",
    "info.detail": "Detail ...",
    "info.calc": "See calculation ›",

    "class.veryHigh": "Very high",
    "class.high": "High",
    "class.medium": "Medium",
    "class.low": "Low",
    "class.veryLow": "Very low",

    "layer.score": "Final priority score",
    "layer.pm25": "PM2.5",
    "layer.pm10": "PM10",
    "layer.builtup": "Built-up area",
    "layer.pop": "Population density",

    "unit.score": "",
    "unit.pm25": "µg/m³",
    "unit.pm10": "µg/m³",
    "unit.builtup": "%",
    "unit.pop": "people/km²",

    "legend.title": "Planting priority",

    "panel.open": "Layers & weights",
    "panel.layer": "Map layer",
    "panel.weights": "Weights (final score)",
    "panel.reset": "Reset",

    "calc.title": "How the score is calculated",
    "calc.intro":
      "Each value is converted to a 0–1 scale: (value − min) ÷ (max − min), using the lowest and highest value across all cells. Each result is multiplied by its weight, then everything is added up.",
    "calc.criterion": "Criterion",
    "calc.value": "Value",
    "calc.range": "Min – Max",
    "calc.normalized": "0–1",
    "calc.weight": "Weight",
    "calc.points": "Points",
    "calc.final": "Final score ({label})",

    "about.button": "About this map",
    "about.title": "About this map",
    "about.purposeTitle": "Purpose",
    "about.purpose":
      "This map shows where trees should be planted first in Kota Bandung to reduce residents’ exposure to air pollution.",
    "about.methodTitle": "Method",
    "about.method":
      "The city is divided into grid cells. Each cell has four values: PM2.5, PM10, built-up area, and population density. Every value is converted to a 0–1 scale, multiplied by a weight, and added up (a weighted overlay). A higher score means a higher planting priority. The weights can be changed in “Layers & weights”.",
    "about.dataTitle": "Data",
    "about.data":
      "Data shown: PM2.5 and land cover from satellite imagery (GHAP, 2022; ESA WorldCover), population density from official 2025 kecamatan-level statistics, and PM10 estimated from measured PM2.5 (no adequate ground monitoring station exists for PM10 in Kota Bandung).",
    "about.limitTitle": "Limitations",
    "about.limit1":
      "Pollution data is coarse and not verified against ground sensors.",
    "about.limit2":
      "Population density counts residents, not daytime population.",
    "about.limit3":
      "Layers with different resolutions were resampled to one grid.",
    "about.limit4":
      "PM10 is not measured directly, it is estimated from measured PM2.5 using a fixed ratio (1.8x), based on ranges reported in regional air quality studies, because no PM10 monitoring station in Kota Bandung provides usable ground-truth data.",
    "about.limit5":
      "10 grid cells with no available plantable land (0% non-built-up, non-water land cover) are excluded from the map and scoring.",
  },

  id: {
    "app.loading": "Memuat data peta...",
    "common.back": "Kembali",
    "common.close": "Tutup",

    "search.title": "Di mana pohon sebaiknya ditanam lebih dulu?",
    "search.subtitle": "Kota Bandung · cari kecamatan",
    "search.placeholder": "Cari kecamatan...",
    "search.top": "{count} area prioritas teratas",
    "search.none": "Tidak ada hasil",

    "info.areaSubtitle":
      "Kecamatan · peringkat {rank} dari {total} · rata-rata dari {cells} sel",
    "info.cellTitle": "Sel #{id}",
    "info.cellSubtitle": "Kecamatan {name}",
    "info.priority": "Prioritas: {label} ({score})",
    "info.detail": "Detail ...",
    "info.calc": "Lihat perhitungan ›",

    "class.veryHigh": "Sangat tinggi",
    "class.high": "Tinggi",
    "class.medium": "Sedang",
    "class.low": "Rendah",
    "class.veryLow": "Sangat rendah",

    "layer.score": "Skor prioritas akhir",
    "layer.pm25": "PM2.5",
    "layer.pm10": "PM10",
    "layer.builtup": "Area terbangun",
    "layer.pop": "Kepadatan penduduk",

    "unit.score": "",
    "unit.pm25": "µg/m³",
    "unit.pm10": "µg/m³",
    "unit.builtup": "%",
    "unit.pop": "jiwa/km²",

    "legend.title": "Prioritas penanaman",

    "panel.open": "Lapisan & bobot",
    "panel.layer": "Lapisan peta",
    "panel.weights": "Bobot (skor akhir)",
    "panel.reset": "Atur ulang",

    "calc.title": "Cara skor dihitung",
    "calc.intro":
      "Setiap nilai diubah ke skala 0–1: (nilai − min) ÷ (maks − min), memakai nilai terendah dan tertinggi dari seluruh sel. Setiap hasil dikalikan bobotnya, lalu semuanya dijumlahkan.",
    "calc.criterion": "Kriteria",
    "calc.value": "Nilai",
    "calc.range": "Min – Maks",
    "calc.normalized": "0–1",
    "calc.weight": "Bobot",
    "calc.points": "Poin",
    "calc.final": "Skor akhir ({label})",

    "about.button": "Tentang peta ini",
    "about.title": "Tentang peta ini",
    "about.purposeTitle": "Tujuan",
    "about.purpose":
      "Peta ini menunjukkan di mana pohon sebaiknya ditanam lebih dulu di Kota Bandung untuk mengurangi paparan polusi udara bagi warga.",
    "about.methodTitle": "Metode",
    "about.method":
      "Kota dibagi menjadi sel-sel grid. Setiap sel memiliki empat nilai: PM2.5, PM10, area terbangun, dan kepadatan penduduk. Setiap nilai diubah ke skala 0–1, dikalikan bobot, lalu dijumlahkan (weighted overlay). Skor yang lebih tinggi berarti prioritas penanaman yang lebih tinggi. Bobot dapat diubah di “Lapisan & bobot”.",
    "about.dataTitle": "Data",
    "about.data":
      "Data yang ditampilkan: PM2.5 dan tutupan lahan dari citra satelit (GHAP, 2022; ESA WorldCover), kepadatan penduduk dari statistik resmi tingkat kecamatan tahun 2025, dan PM10 yang diestimasi dari PM2.5 terukur (tidak ada stasiun pemantauan PM10 yang memadai di Kota Bandung).",
    "about.limitTitle": "Keterbatasan",
    "about.limit1":
      "Data polusi beresolusi kasar dan belum diverifikasi dengan sensor di lapangan.",
    "about.limit2":
      "Kepadatan penduduk menghitung penduduk tetap, bukan penduduk pada siang hari.",
    "about.limit3":
      "Layer dengan resolusi berbeda disesuaikan (resampling) ke satu grid.",
    "about.limit4":
      "PM10 tidak diukur langsung, melainkan diestimasi dari PM2.5 terukur dengan rasio tetap (1,8x), berdasarkan rentang yang dilaporkan dalam studi kualitas udara regional, karena tidak ada stasiun pemantauan PM10 di Kota Bandung yang menyediakan data acuan lapangan yang dapat dipakai.",
    "about.limit5":
      "10 sel grid tanpa lahan yang dapat ditanami (0% tutupan lahan non-terbangun dan non-air) tidak ditampilkan di peta dan tidak diberi skor.",
  },
};
