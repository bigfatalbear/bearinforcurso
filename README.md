# BearInforCurso

Curso de informática prático, responsivo e instalável como PWA. O MVP funciona localmente, usa hash routing para GitHub Pages e salva o progresso neste dispositivo.

## Começar

Requisitos: Node.js 20 ou superior e npm.

```powershell
npm install
npm start
```

Abra `http://127.0.0.1:4173`. Para validar e preparar os arquivos estáticos:

```powershell
npm test
npm run check
npm run build
```

Consulte [docs/README.md](docs/README.md) para configuração, Supabase, deploy, conteúdo e segurança.

**Integrações externas:** Supabase Auth e sincronização estão configurados com chave pública e políticas RLS. A integração InfinitePay já tem criação de pedido e verificação do pagamento no servidor, mas continua desativada até configurar a conta e a chave de API nas Edge Functions. Preços sugeridos: R$ 19,90, R$ 24,90 e R$ 29,90 por módulo pago, em pagamento único; checkout sem cobrança ativa.

Identificador público do projeto: `2dfce9de-de4b-57ae-a291-a170c20195cd`.
