-- T-541: template bawaan `landmark` untuk venue yang sudah ada dan venue baru. Penanda landmark
-- disimpan di `features.props.landmark` (boolean), seperti properti fitur opsional lain.

insert into public.instruction_templates (venue_id, action, text_id, text_en)
select v.id, 'landmark', 'setelah {landmark}', 'after {landmark}'
from public.venues v
on conflict (venue_id, action) do nothing;

create or replace function app.on_venue_created() returns trigger
language plpgsql
as $$
begin
  insert into public.floors (venue_id, is_outdoor, name, level)
  values (new.id, true, 'Area Luar', 0);

  insert into public.display_settings (venue_id) values (new.id);

  insert into public.location_types (venue_id, name, icon) values (new.id, 'Lokasi', 'map-pin');

  insert into public.instruction_templates (venue_id, action, text_id, text_en) values
    (new.id, 'start',          'Mulai dari {origin}',            'Start at {origin}'),
    (new.id, 'straight',       'Jalan lurus {distance} m',       'Go straight for {distance} m'),
    (new.id, 'turn_left',      'Belok kiri',                     'Turn left'),
    (new.id, 'turn_right',     'Belok kanan',                    'Turn right'),
    (new.id, 'slight_left',    'Agak ke kiri',                   'Bear left'),
    (new.id, 'slight_right',   'Agak ke kanan',                  'Bear right'),
    (new.id, 'landmark',       'setelah {landmark}',             'after {landmark}'),
    (new.id, 'elevator_up',    'Naik lift ke {floor}',           'Take the elevator up to {floor}'),
    (new.id, 'elevator_down',  'Turun lift ke {floor}',          'Take the elevator down to {floor}'),
    (new.id, 'escalator_up',   'Naik eskalator ke {floor}',      'Take the escalator up to {floor}'),
    (new.id, 'escalator_down', 'Turun eskalator ke {floor}',     'Take the escalator down to {floor}'),
    (new.id, 'stairs_up',      'Naik tangga ke {floor}',         'Take the stairs up to {floor}'),
    (new.id, 'stairs_down',    'Turun tangga ke {floor}',        'Take the stairs down to {floor}'),
    (new.id, 'exit_building',  'Keluar dari {building}',         'Exit {building}'),
    (new.id, 'enter_building', 'Masuk ke {building}',            'Enter {building}'),
    (new.id, 'arrive',         'Tiba di {destination}',          'Arrive at {destination}');

  return new;
end
$$;
