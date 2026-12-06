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
    "search.lowSpace": "Limited land",

    "info.areaSubtitle":
      "Kecamatan · rank {rank} of {total} · average of {cells} cells",
    "info.cellTitle": "Cell #{id}",
    "info.cellSubtitle": "Kecamatan {name}",
    "info.areaSubtitleLowSpace":
      "Kecamatan · not ranked · no cell with at least {min} ha of plantable land",
    "info.lowSpaceNote":
      "Less than {min} ha of plantable land, so no priority score is given. The need may still be high, but regular planting is hard here. Consider alternatives such as vertical gardens or green roofs.",
    "info.plantableTotal": "Plantable land (total)",
    "info.plantableOf": "of {total}\u00a0ha",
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
    "layer.builtup": "Built-up area (land cover)",
    "layer.pop": "Population density",
    "layer.plantable_ha": "Plantable land",

    "view.label": "Map view",
    "view.kecamatan": "Kecamatan",
    "view.cells": "Cells",

    "unit.score": "",
    "unit.pm25": "µg/m³",
    "unit.builtup": "%",
    "unit.pop": "people/km²",
    "unit.plantable_ha": "ha",

    "legend.title": "Planting priority",
    "legend.lowSpace": "Limited plantable land (< {min} ha)",

    "panel.open": "Layers & weights",
    "panel.layer": "Map layer",
    "panel.weights": "Weights (final score)",
    "panel.reset": "Reset",

    "calc.title": "How the score is calculated",
    "calc.intro":
      "Each value is converted to a 0–1 scale: (value − min) ÷ (max − min), using the lowest and highest value across all cells with at least {min} ha of plantable land. Each result is multiplied by its weight, then everything is added up.",
    "calc.criterion": "Criterion",
    "calc.value": "Value",
    "calc.range": "Min – Max",
    "calc.normalized": "0–1",
    "calc.weight": "Weight",
    "calc.points": "Points",
    "calc.final": "Final score ({label})",

    "export.csv": "Download CSV",
    "csv.rank": "rank",
    "csv.kecamatan": "kecamatan",
    "csv.status": "status",
    "csv.score": "score",
    "csv.priorityClass": "priority_class",
    "csv.scoredCells": "scored_cells",
    "csv.totalCells": "total_cells",
    "csv.pm25": "pm25_ugm3",
    "csv.builtup": "builtup_pct",
    "csv.pop": "population_per_km2",
    "csv.plantable": "plantable_ha_total",
    "csv.basedOn": "values_based_on",
    "csv.wPm25": "weight_pm25_pct",
    "csv.wBuiltup": "weight_builtup_pct",
    "csv.wPop": "weight_pop_pct",
    "csv.minHa": "min_plantable_ha",
    "csv.ranked": "ranked",
    "csv.lowLand": "low_plantable_land",
    "csv.scoredCellsVal": "scored_cells",
    "csv.allCellsVal": "all_cells",
    "csv.veryHigh": "very_high",
    "csv.high": "high",
    "csv.medium": "medium",
    "csv.low": "low",
    "csv.veryLow": "very_low",

    "about.button": "About this map",
    "about.title": "About this map",
    "about.purposeTitle": "Purpose",
    "about.purpose":
      "This map shows where trees should be planted first in Kota Bandung to reduce residents’ exposure to air pollution.",
    "about.methodTitle": "Method",
    "about.method":
      "The city is divided into hexagonal grid cells of about 1 km² (100 ha) each. Each cell has three values: PM2.5, built-up area (from land cover), and population density. Every value is converted to a 0–1 scale, multiplied by a weight, and added up (a weighted overlay). The map shows the average score of the cells inside each kecamatan. A higher score means a higher planting priority. The default weights come from an AHP pairwise comparison by the authors (built-up 64%, population 26%, PM2.5 10%) and can be changed in “Layers & weights”. Cells with less than {min} ha of plantable land are not scored; a kecamatan without any scored cell is shown in grey.",
    "about.dataTitle": "Data",
    "about.data":
      "PM2.5 and land cover (built-up area and plantable land) come from satellite imagery (GHAP, 2022; ESA WorldCover). Plantable land means grassland, cropland and bare or sparsely vegetated land (WorldCover classes 30, 40 and 60); existing tree cover, built-up areas and water are not counted. Population density comes from official 2025 kecamatan-level statistics.",
    "about.limitTitle": "Limitations",
    "about.limit1":
      "Pollution data is coarse and not verified against ground sensors.",
    "about.limit2":
      "Population density counts residents, not daytime population.",
    "about.limit3":
      "Layers with different resolutions were resampled to one grid.",
    "about.limit4":
      "PM10 is not a separate criterion. No PM10 monitoring station in Kota Bandung provides usable ground-truth data, and an estimate from PM2.5 would only repeat the same information.",
    "about.limit5":
      "Cells with less than {min} ha of plantable land are not scored. The {min} ha threshold is an assumption, and the ranking changes when it changes. Kecamatan without any scored cell are listed as not ranked.",
    "about.limit6":
      "The weights reflect the authors’ judgment (AHP pairwise comparison). Built-up area, population density and PM2.5 are positively correlated, so they partly measure the same thing: how dense and urbanized an area is.",
    "about.limit7":
      "The map is a first screening tool. Choosing actual planting sites needs a field survey (soil, underground utilities, land permits).",

    "source.pm25": "GHAP satellite estimate, 2022",
    "source.builtup": "ESA WorldCover v200, 2021",
    "source.pop": "Disdukcapil via Open Data Kota Bandung, 2025",
    "source.plantable_ha": "ESA WorldCover v200, 2021",

    "tour.button": "Take the tour",
    "tour.skip": "Skip tour",
    "tour.next": "Continue",
    "tour.finish": "Finish",
    "tour.intro.title": "Explore the map",
    "tour.intro.text":
      "A one-minute tour of the tools that show where trees are needed most in Kota Bandung.",
    "tour.intro.hint": "Click or tap anywhere to begin",
    "tour.search.title": "Start with a name",
    "tour.search.text":
      "Type a kecamatan to jump straight to it. With nothing typed, the list begins with the districts that need trees most.",
    "tour.map.title": "Or point at the map",
    "tour.map.text":
      "Every district is colored by planting priority. Deeper red means trees are needed sooner. Click one to see its rank and numbers.",
    "tour.legend.title": "What the colors mean",
    "tour.legend.text":
      "This key follows the map. Pick another layer and it switches to the ranges of PM2.5, built-up area or population.",
    "tour.layers.title": "Make the ranking yours",
    "tour.layers.text":
      "Open this panel to view one factor at a time, or drag the weights to decide what matters most. The map updates as you move them. Reset takes everything back to the start.",
    "tour.export.title": "Take it with you",
    "tour.export.text":
      "Download the full district ranking as a CSV file, using the weights you have set.",
    "tour.help.title": "Come back anytime",
    "tour.help.text":
      "“i” explains the method and the limits of the data. “?” plays this tour again. Now go find where Bandung needs trees first.",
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
    "search.lowSpace": "Lahan minim",

    "info.areaSubtitle":
      "Kecamatan · peringkat {rank} dari {total} · rata-rata dari {cells} sel",
    "info.cellTitle": "Sel #{id}",
    "info.cellSubtitle": "Kecamatan {name}",
    "info.areaSubtitleLowSpace":
      "Kecamatan · tidak diberi peringkat · tidak ada sel dengan lahan tanam minimal {min} ha",
    "info.lowSpaceNote":
      "Lahan yang bisa ditanami kurang dari {min} ha, sehingga tidak diberi skor prioritas. Kebutuhannya bisa saja tinggi, tetapi penanaman biasa sulit dilakukan di sini. Pertimbangkan alternatif seperti taman vertikal atau atap hijau.",
    "info.plantableTotal": "Lahan tanam (total)",
    "info.plantableOf": "dari {total}\u00a0ha",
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
    "layer.builtup": "Area terbangun (tutupan lahan)",
    "layer.pop": "Kepadatan penduduk",
    "layer.plantable_ha": "Lahan tanam",

    "view.label": "Tampilan peta",
    "view.kecamatan": "Kecamatan",
    "view.cells": "Sel",

    "unit.score": "",
    "unit.pm25": "µg/m³",
    "unit.builtup": "%",
    "unit.pop": "jiwa/km²",
    "unit.plantable_ha": "ha",

    "legend.title": "Prioritas penanaman",
    "legend.lowSpace": "Lahan tanam minim (< {min} ha)",

    "panel.open": "Lapisan & bobot",
    "panel.layer": "Lapisan peta",
    "panel.weights": "Bobot (skor akhir)",
    "panel.reset": "Atur ulang",

    "calc.title": "Cara skor dihitung",
    "calc.intro":
      "Setiap nilai diubah ke skala 0–1: (nilai − min) ÷ (maks − min), memakai nilai terendah dan tertinggi dari seluruh sel dengan lahan tanam minimal {min} ha. Setiap hasil dikalikan bobotnya, lalu semuanya dijumlahkan.",
    "calc.criterion": "Kriteria",
    "calc.value": "Nilai",
    "calc.range": "Min – Maks",
    "calc.normalized": "0–1",
    "calc.weight": "Bobot",
    "calc.points": "Poin",
    "calc.final": "Skor akhir ({label})",

    "export.csv": "Unduh CSV",
    "csv.rank": "peringkat",
    "csv.kecamatan": "kecamatan",
    "csv.status": "status",
    "csv.score": "skor",
    "csv.priorityClass": "kelas_prioritas",
    "csv.scoredCells": "sel_diskor",
    "csv.totalCells": "total_sel",
    "csv.pm25": "pm25_ugm3",
    "csv.builtup": "area_terbangun_persen",
    "csv.pop": "kepadatan_jiwa_per_km2",
    "csv.plantable": "lahan_tanam_total_ha",
    "csv.basedOn": "nilai_berdasarkan",
    "csv.wPm25": "bobot_pm25_persen",
    "csv.wBuiltup": "bobot_area_terbangun_persen",
    "csv.wPop": "bobot_penduduk_persen",
    "csv.minHa": "batas_lahan_tanam_ha",
    "csv.ranked": "berperingkat",
    "csv.lowLand": "lahan_tanam_minim",
    "csv.scoredCellsVal": "sel_diskor",
    "csv.allCellsVal": "semua_sel",
    "csv.veryHigh": "sangat_tinggi",
    "csv.high": "tinggi",
    "csv.medium": "sedang",
    "csv.low": "rendah",
    "csv.veryLow": "sangat_rendah",

    "about.button": "Tentang peta ini",
    "about.title": "Tentang peta ini",
    "about.purposeTitle": "Tujuan",
    "about.purpose":
      "Peta ini menunjukkan di mana pohon sebaiknya ditanam lebih dulu di Kota Bandung untuk mengurangi paparan polusi udara bagi warga.",
    "about.methodTitle": "Metode",
    "about.method":
      "Kota dibagi menjadi sel-sel grid heksagon dengan luas sekitar 1 km² (100 ha) per sel. Setiap sel memiliki tiga nilai: PM2.5, area terbangun (dari tutupan lahan), dan kepadatan penduduk. Setiap nilai diubah ke skala 0–1, dikalikan bobot, lalu dijumlahkan (weighted overlay). Peta menampilkan rata-rata skor sel di dalam tiap kecamatan. Skor yang lebih tinggi berarti prioritas penanaman yang lebih tinggi. Bobot awal berasal dari perbandingan berpasangan AHP oleh penulis (area terbangun 64%, penduduk 26%, PM2.5 10%) dan dapat diubah di “Lapisan & bobot”. Sel dengan lahan tanam kurang dari {min} ha tidak diberi skor; kecamatan tanpa satu pun sel yang diberi skor ditampilkan abu-abu.",
    "about.dataTitle": "Data",
    "about.data":
      "PM2.5 dan tutupan lahan (area terbangun dan lahan tanam) berasal dari citra satelit (GHAP, 2022; ESA WorldCover). Lahan tanam adalah padang rumput, lahan pertanian, dan lahan terbuka atau bervegetasi jarang (kelas WorldCover 30, 40, dan 60); tutupan pohon yang sudah ada, area terbangun, dan air tidak dihitung. Kepadatan penduduk berasal dari statistik resmi tingkat kecamatan tahun 2025.",
    "about.limitTitle": "Keterbatasan",
    "about.limit1":
      "Data polusi beresolusi kasar dan belum diverifikasi dengan sensor di lapangan.",
    "about.limit2":
      "Kepadatan penduduk menghitung penduduk tetap, bukan penduduk pada siang hari.",
    "about.limit3":
      "Layer dengan resolusi berbeda disesuaikan (resampling) ke satu grid.",
    "about.limit4":
      "PM10 tidak dipakai sebagai kriteria terpisah. Tidak ada stasiun pemantauan PM10 di Kota Bandung yang menyediakan data acuan lapangan yang dapat dipakai, dan estimasi dari PM2.5 hanya akan mengulang informasi yang sama.",
    "about.limit5":
      "Sel dengan lahan tanam kurang dari {min} ha tidak diberi skor. Batas {min} ha adalah asumsi, dan peringkat berubah jika batas ini berubah. Kecamatan tanpa satu pun sel yang diberi skor dicantumkan sebagai tidak diberi peringkat.",
    "about.limit6":
      "Bobot mencerminkan penilaian penulis (perbandingan berpasangan AHP). Area terbangun, kepadatan penduduk, dan PM2.5 berkorelasi positif, sehingga sebagian mengukur hal yang sama: seberapa padat dan terurbanisasi suatu area.",
    "about.limit7":
      "Peta ini adalah alat penyaringan awal. Menentukan lokasi tanam yang sebenarnya memerlukan survei lapangan (tanah, utilitas bawah tanah, izin lahan).",

    "source.pm25": "Estimasi satelit GHAP, 2022",
    "source.builtup": "ESA WorldCover v200, 2021",
    "source.pop": "Disdukcapil via Open Data Kota Bandung, 2025",
    "source.plantable_ha": "ESA WorldCover v200, 2021",

    "tour.button": "Ikuti tur",
    "tour.skip": "Lewati tur",
    "tour.next": "Lanjut",
    "tour.finish": "Selesai",
    "tour.intro.title": "Jelajahi peta",
    "tour.intro.text":
      "Tur satu menit untuk mengenal fitur yang menunjukkan di mana pohon paling dibutuhkan di Kota Bandung.",
    "tour.intro.hint": "Klik atau ketuk di mana saja untuk mulai",
    "tour.search.title": "Mulai dari nama",
    "tour.search.text":
      "Ketik nama kecamatan untuk langsung menuju ke sana. Jika kosong, daftar dimulai dari kecamatan yang paling butuh pohon.",
    "tour.map.title": "Atau tunjuk di peta",
    "tour.map.text":
      "Setiap kecamatan diwarnai sesuai prioritas penanaman. Makin merah tua, makin mendesak untuk ditanami. Klik satu untuk melihat peringkat dan angkanya.",
    "tour.legend.title": "Arti warnanya",
    "tour.legend.text":
      "Keterangan ini mengikuti peta. Pilih lapisan lain dan isinya berganti menjadi rentang PM2.5, area terbangun, atau penduduk.",
    "tour.layers.title": "Atur peringkat sesuai kebutuhan",
    "tour.layers.text":
      "Buka panel ini untuk melihat satu faktor saja, atau geser bobot untuk menentukan mana yang paling penting. Peta berubah saat Anda menggeser. Atur ulang mengembalikan semuanya ke awal.",
    "tour.export.title": "Bawa hasilnya",
    "tour.export.text":
      "Unduh peringkat seluruh kecamatan sebagai file CSV, sesuai bobot yang Anda atur.",
    "tour.help.title": "Kembali kapan saja",
    "tour.help.text":
      "“i” menjelaskan metode dan keterbatasan data. “?” memutar tur ini lagi. Sekarang, temukan di mana Bandung paling butuh pohon.",
  },
};
