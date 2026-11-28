update public.modulos
set preco_centavos = case id
  when 'modulo_2' then 1990
  when 'modulo_3' then 2490
  when 'modulo_4' then 2990
end
where id in ('modulo_2', 'modulo_3', 'modulo_4');
