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

**Integrações externas:** Supabase Auth e sincronização estão configurados com chave pública e políticas RLS. O checkout InfinitePay está ativo: os pagamentos são confirmados no servidor antes da liberação do acesso. Preços por módulo: R$ 19,90, R$ 24,90 e R$ 29,90, em pagamento único com acesso permanente.

Identificador público do projeto: `2dfce9de-de4b-57ae-a291-a170c20195cd`.
