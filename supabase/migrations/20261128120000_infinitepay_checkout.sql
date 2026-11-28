-- Public catalog fields are safe to display; course access remains policy-controlled.
drop policy if exists modulos_catalog_public on public.modulos;
create policy modulos_catalog_public on public.modulos
  for select to anon, authenticated using (ativo);

create or replace function public.confirmar_pedido_infinitepay(
  p_order_nsu text,
  p_transaction_nsu text,
  p_amount integer,
  p_capture_method text,
  p_invoice_slug text,
  p_webhook_payload jsonb
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_pedido public.pedidos_infinitepay%rowtype;
begin
  select * into v_pedido
  from public.pedidos_infinitepay
  where order_nsu = p_order_nsu
  for update;

  if not found then
    return false;
  end if;

  if v_pedido.status = 'pago' then
    return v_pedido.external_transaction_id = p_transaction_nsu;
  end if;

  if v_pedido.status <> 'pendente' or v_pedido.valor_centavos <> p_amount then
    return false;
  end if;

  update public.pedidos_infinitepay
  set status = 'pago',
      external_transaction_id = p_transaction_nsu,
      webhook_payload = jsonb_build_object(
        'invoice_slug', p_invoice_slug,
        'capture_method', p_capture_method,
        'verified', true
      ) || coalesce(p_webhook_payload, '{}'::jsonb),
      pago_em = now()
  where id = v_pedido.id;

  if v_pedido.item_comprado = 'curso_completo' then
    update public.perfis_alunos
    set plano_completo = true
    where id = v_pedido.aluno_id;
  else
    update public.perfis_alunos
    set modulos_liberados = array(
      select distinct unnest(modulos_liberados || array[v_pedido.item_comprado])
    )
    where id = v_pedido.aluno_id;
  end if;

  if not found then
    raise exception 'Perfil do comprador não encontrado';
  end if;

  return true;
end;
$$;

revoke all on function public.confirmar_pedido_infinitepay(text, text, integer, text, text, jsonb) from public, anon, authenticated;
grant execute on function public.confirmar_pedido_infinitepay(text, text, integer, text, text, jsonb) to service_role;
