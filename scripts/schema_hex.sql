-- Run AFTER scripts/seed_hex.sql (which creates grid_cells_hex).
-- Public read access: anyone can read the cells, nobody can write.
alter table public.grid_cells_hex enable row level security;

create policy "Public read access" on public.grid_cells_hex
  for select to anon, authenticated using (true);

grant select on public.grid_cells_hex to anon, authenticated;

create or replace function public.get_grid_hex()
 returns json
 language sql
 stable
 set search_path to 'public', 'extensions'
as $function$
  select json_build_object(
    'type', 'FeatureCollection',
    'features', coalesce(json_agg(
      json_build_object(
        'type', 'Feature',
        'properties', json_build_object(
          'id', id,
          'kecamatan', kecamatan,
          'pm25', pm25,
          'builtup', builtup,
          'pop', pop,
          'plantable_ha', plantable_ha
        ),
        'geometry', st_asgeojson(geom)::json
      ) order by id
    ), '[]'::json)
  )
  from grid_cells_hex;
$function$;

grant execute on function public.get_grid_hex() to anon, authenticated;
