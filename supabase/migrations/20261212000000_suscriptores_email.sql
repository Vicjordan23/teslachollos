-- Lista de email semanal (12/12/2026). Solo la toca el servidor con la clave de servicio: RLS activo y sin políticas.
create table if not exists public.suscriptores_email (
  id bigint generated always as identity primary key,
  email text not null unique check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  origen text check (char_length(origen) <= 60),
  token uuid not null default gen_random_uuid() unique,
  creado timestamptz not null default now(),
  baja timestamptz,
  ultimo_envio timestamptz
);
alter table public.suscriptores_email enable row level security;
