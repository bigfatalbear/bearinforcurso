-- BearInforCurso public project identifier: 2dfce9de-de4b-57ae-a291-a170c20195cd
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.perfis_alunos (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  nome text,
  avatar_url text,
  is_admin boolean not null default false,
  plano_completo boolean not null default false,
  modulos_liberados text[] not null default array['modulo_1']::text[],
  progresso_aulas jsonb not null default '{}'::jsonb,
  preferencias jsonb not null default '{}'::jsonb,
  ultimo_acesso timestamptz,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.modulos (
  id text primary key,
  ordem integer not null,
  titulo text not null,
  descricao_curta text,
  descricao text,
  preco_centavos integer not null default 0 check (preco_centavos >= 0),
  gratuito boolean not null default false,
  ativo boolean not null default true,
  capa_url text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.aulas_conteudo (
  id uuid primary key default gen_random_uuid(),
  modulo_id text not null references public.modulos(id) on delete cascade,
  ordem integer not null,
  titulo text not null,
  subtitulo_gancho text,
  objetivo text,
  audio_url text,
  roteiro_audio_tts text,
  duracao_estimada_segundos integer check (duracao_estimada_segundos is null or duracao_estimada_segundos > 0),
  cards_visuais jsonb not null default '[]'::jsonb,
  ativo boolean not null default false,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  unique (modulo_id, ordem)
);

create table if not exists public.pedidos_infinitepay (
  id uuid primary key default gen_random_uuid(),
  aluno_id uuid not null references public.perfis_alunos(id) on delete restrict,
  item_comprado text not null,
  valor_centavos integer not null check (valor_centavos > 0),
  status text not null default 'pendente' check (status in ('pendente', 'pago', 'cancelado', 'falhou')),
  checkout_url text,
  order_nsu text not null unique,
  external_transaction_id text unique,
  webhook_payload jsonb,
  pago_em timestamptz,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.configuracoes_sistema (
  chave text primary key,
  valor text,
  publico boolean not null default false,
  atualizado_em timestamptz not null default now()
);

create table if not exists public.logs_auditoria (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.perfis_alunos(id) on delete set null,
  acao text not null,
  entidade text not null,
  entidade_id text,
  detalhes_json jsonb not null default '{}'::jsonb,
  criado_em timestamptz not null default now()
);

create index if not exists aulas_conteudo_modulo_ordem_idx on public.aulas_conteudo (modulo_id, ordem);
create index if not exists pedidos_aluno_criado_idx on public.pedidos_infinitepay (aluno_id, criado_em desc);
create index if not exists logs_auditoria_criado_idx on public.logs_auditoria (criado_em desc);

create or replace function public.atualizar_atualizado_em()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.atualizado_em = now();
  return new;
end;
$$;

create or replace function public.eh_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.perfis_alunos
    where id = (select auth.uid()) and is_admin
  );
$$;

revoke all on function public.eh_admin() from public;
grant execute on function public.eh_admin() to anon, authenticated;

create or replace function public.tem_acesso_modulo(p_modulo_id text)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.perfis_alunos p
    where p.id = (select auth.uid())
      and (p.plano_completo or p_modulo_id = any(p.modulos_liberados))
  );
$$;

revoke all on function public.tem_acesso_modulo(text) from public;
grant execute on function public.tem_acesso_modulo(text) to anon, authenticated;

create or replace function public.criar_perfil_aluno()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.perfis_alunos (id, email, nome)
  values (new.id, coalesce(new.email, ''), nullif(new.raw_user_meta_data ->> 'name', ''))
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists criar_perfil_apos_cadastro on auth.users;
create trigger criar_perfil_apos_cadastro
after insert on auth.users
for each row execute procedure public.criar_perfil_aluno();

drop trigger if exists perfis_atualizado_em on public.perfis_alunos;
create trigger perfis_atualizado_em before update on public.perfis_alunos
for each row execute procedure public.atualizar_atualizado_em();
drop trigger if exists modulos_atualizado_em on public.modulos;
create trigger modulos_atualizado_em before update on public.modulos
for each row execute procedure public.atualizar_atualizado_em();
drop trigger if exists aulas_atualizado_em on public.aulas_conteudo;
create trigger aulas_atualizado_em before update on public.aulas_conteudo
for each row execute procedure public.atualizar_atualizado_em();
drop trigger if exists pedidos_atualizado_em on public.pedidos_infinitepay;
create trigger pedidos_atualizado_em before update on public.pedidos_infinitepay
for each row execute procedure public.atualizar_atualizado_em();

alter table public.perfis_alunos enable row level security;
alter table public.modulos enable row level security;
alter table public.aulas_conteudo enable row level security;
alter table public.pedidos_infinitepay enable row level security;
alter table public.configuracoes_sistema enable row level security;
alter table public.logs_auditoria enable row level security;

revoke all on public.perfis_alunos, public.modulos, public.aulas_conteudo,
  public.pedidos_infinitepay, public.configuracoes_sistema, public.logs_auditoria from anon, authenticated;

grant select on public.perfis_alunos to authenticated;
grant update (nome, avatar_url, progresso_aulas, preferencias, ultimo_acesso, atualizado_em)
  on public.perfis_alunos to authenticated;
grant select on public.modulos, public.aulas_conteudo to anon, authenticated;
grant select on public.configuracoes_sistema to anon, authenticated;
grant select on public.logs_auditoria to authenticated;

drop policy if exists perfis_select_own on public.perfis_alunos;
create policy perfis_select_own on public.perfis_alunos
  for select to authenticated using (id = (select auth.uid()) or (select public.eh_admin()));
drop policy if exists perfis_update_own on public.perfis_alunos;
create policy perfis_update_own on public.perfis_alunos
  for update to authenticated using (id = (select auth.uid()) or (select public.eh_admin()))
  with check (id = (select auth.uid()) or (select public.eh_admin()));

drop policy if exists modulos_read_accessible on public.modulos;
create policy modulos_read_accessible on public.modulos
  for select to anon, authenticated using (
    ativo and (
      gratuito
      or (select public.eh_admin())
      or (select public.tem_acesso_modulo(public.modulos.id))
    )
  );

drop policy if exists aulas_read_accessible on public.aulas_conteudo;
create policy aulas_read_accessible on public.aulas_conteudo
  for select to anon, authenticated using (
    ativo and exists (
      select 1 from public.modulos m
      where m.id = modulo_id and m.ativo and (
        m.gratuito
        or (select public.eh_admin())
        or (select public.tem_acesso_modulo(m.id))
      )
    )
  );

drop policy if exists configuracoes_read_public on public.configuracoes_sistema;
create policy configuracoes_read_public on public.configuracoes_sistema
  for select to anon, authenticated using (publico or (select public.eh_admin()));

drop policy if exists auditoria_read_admin on public.logs_auditoria;
create policy auditoria_read_admin on public.logs_auditoria
  for select to authenticated using ((select public.eh_admin()));

-- Orders, payment confirmation, role provisioning, and content writes are server-only.
-- Do not grant client insert/update/delete; use authenticated Edge Functions and RLS.
