# Usage: pip install pyproj ; python make_seed_v2.py <grid_final_v2.gpkg> <output.sql>
# Reads the final QGIS grid (EPSG:32748), reprojects cell corners to WGS84 and writes the Supabase seed.
import sqlite3, sys
from pyproj import Transformer
src, out = sys.argv[1], sys.argv[2]
c = sqlite3.connect(src)
rows = c.execute('''select row_index,col_index,nama_kecamatan,pm25_mean,builtup_pct,
 kepadatan_2025_kepadatan_penduduk,plantable_pct,left,right,top,bottom
 from grid_final_v2 order by row_index,col_index''').fetchall()
tr = Transformer.from_crs("EPSG:32748","EPSG:4326",always_xy=True)
vals=[]
for i,(r,cc,kec,pm,bu,pop,pl,l,rt,t,b) in enumerate(rows,1):
    pts=[(l,t),(rt,t),(rt,b),(l,b),(l,t)]
    ring=", ".join("%.6f %.6f"%tr.transform(x,y) for x,y in pts)
    k=kec.replace("'","''")
    vals.append("(%d, '%s', %.2f, %.2f, %d, %.3f, ST_GeomFromText('POLYGON((%s))', 4326))"%(i,k,pm,bu,round(pop),pl,ring))
sql = """-- GreenGIS seed v2: 181 sel grid (1 km x 1 km), semua sel disertakan.
-- plantable_ha = luas lahan bisa ditanami per sel (sel 1 km2 = 100 ha, jadi persen = hektar).
-- Kelayakan (>= 1 ha) ditentukan di aplikasi, bukan di database.
create table if not exists grid_cells_v2 (
  id integer primary key,
  kecamatan text not null,
  pm25 numeric not null,
  builtup numeric not null,
  pop integer not null,
  plantable_ha numeric not null,
  geom geometry(Polygon, 4326) not null
);
truncate table grid_cells_v2;
insert into grid_cells_v2 (id, kecamatan, pm25, builtup, pop, plantable_ha, geom) values
""" + ",\n".join(vals) + ";\n"
open(out,"w").write(sql)
print(len(vals),"rows")
