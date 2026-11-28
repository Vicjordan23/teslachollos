-- Altas y bajas de los canales de Telegram (Chollesla Control, fase 1).
-- Solo canal, tipo y hora: ningún dato de la persona. Lo escribe el webhook con la clave de servicio.
create table if not exists public.telegram_altas (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  canal text not null,
  tipo text not null check (tipo in ('alta', 'baja'))
);
create index if not exists telegram_altas_creado on public.telegram_altas (creado desc);
alter table public.telegram_altas enable row level security;
-- Sin políticas: nadie la lee con la clave pública; solo el servidor (clave de servicio).
