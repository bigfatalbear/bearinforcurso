import { APP_CONFIG } from "./config.js";
import { courseModules, findLesson, findModule, getCourseModules, setCourseModules, allLessons, validateCourse } from "./course-data.js";
import { getLocalProfile, updateLocalProfile, authStatus, signIn, signUp, requestPasswordRecovery, updatePassword, signOut, getAuthSession, completeAuthCallback } from "./auth.js";
import { localizeAuthError } from "./auth-errors.js";
import { getLessonProgress, getOverallProgress, getProgress, saveLessonProgress } from "./state.js";
import { storage, preferences } from "./storage.js";
import { parseRoute, navigate, routeHref, safeLessonRoute } from "./router.js";
import { renderLessonCard, getCardCount } from "./lesson-engine.js";
import { copyPixCode, openSupportModal, closeModal, handleModalBackdrop } from "./payments.js";
import { registerOfflineSupport, updateConnectionBanner, applyServiceWorkerUpdate } from "./offline.js";
import { escapeHtml, toast, renderProgress, setPageTitle } from "./ui/dom.js";
import { createCheckoutLink, loadPublicCatalogPrices, loadRemoteEntitlements, loadRemoteProgress, saveRemoteProgress } from "./supabase.js";

const main = document.querySelector("#main-content");
const appState = { lessonId: null, cardIndex: 0, serviceWorkerRegistration: null, installPrompt: null, entitlements: { fullCourse: false, modules: [] }, catalogPrices: {} };
let adminPreviewId = null;
let adminHotspotCardIndex = 0;
let adminHotspotIndex = 0;
let dragHotspot = null;
let speechRate = 1;
let pendingProgressSync = null;
let progressSyncTimer = null;
let syncWarningShown = false;

function moduleAccessible(module) {
  return Boolean(module.free || appState.entitlements.fullCourse || appState.entitlements.modules.includes(module.id));
}

function modulePrice(module) {
  return appState.catalogPrices[module.id]?.priceCents ?? module.priceCents ?? module.demoPrice ?? 0;
}

function formatPrice(priceCents) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(priceCents / 100);
}

function getLastLesson(progress) {
  const completedLessons = progress.lessons ?? {};
  const unfinished = allLessons()
    .filter(({ lesson }) => completedLessons[lesson.id] && !completedLessons[lesson.id].completed)
    .sort((a, b) => String(completedLessons[b.lesson.id].updatedAt).localeCompare(String(completedLessons[a.lesson.id].updatedAt)));
  if (unfinished.length) return unfinished[0];
  return allLessons().find(({ module }) => moduleAccessible(module)) ?? null;
}

function renderModuleCard(module, progress) {
  const accessible = moduleAccessible(module);
  const lessons = module.lessons.map(({ id }) => progress.lessons[id]).filter(Boolean);
  const percent = lessons.length ? Math.round(lessons.reduce((sum, item) => sum + (item.percent ?? 0), 0) / module.lessons.length) : 0;
  const priceCents = modulePrice(module);
  const price = module.free ? "Gratuito" : priceCents ? formatPrice(priceCents) : "Preço indisponível";
  return `<article class="module-card module-card-${module.order}">
    <div class="module-meta"><span class="badge">${String(module.order).padStart(2, "0")}</span><span class="badge ${accessible ? "badge-free" : "badge-locked"}">${accessible ? "Acesso aberto" : "Prévia"}</span></div>
    <h3>${escapeHtml(module.title)}</h3>
    <p>${escapeHtml(module.shortDescription)}</p>
    <div class="module-price-row"><strong class="module-price">${escapeHtml(price)}</strong><span class="muted">${module.free ? "sem custo" : "pagamento único"}</span></div>
    ${renderProgress(percent, `Progresso em ${module.title}`)}
    <div class="progress-summary"><span>${module.lessons.length} aulas</span><span>${percent}%</span></div>
    <a class="button ${accessible ? "button-primary" : "button-outline"}" href="${routeHref(`/modulo/${encodeURIComponent(module.id)}`)}">${accessible ? "Explorar trilha" : "Ver prévia"}</a>
  </article>`;
}

async function renderHome() {
  const profile = getLocalProfile();
  const progress = await getProgress();
  const summary = await getOverallProgress(allLessons());
  const next = getLastLesson(progress);
  const signedIn = Boolean(getAuthSession()?.access_token);
  const firstLessonId = allLessons()[0]?.lesson.id;
  const startLessonPath = `/aula/${encodeURIComponent(signedIn && next ? next.lesson.id : firstLessonId)}`;
  const startPath = signedIn ? startLessonPath : `/cadastro?next=${encodeURIComponent(startLessonPath)}`;
  const onboardingSkipped = preferences.get("onboardingSkipped", false);
  const modules = getCourseModules();
  const paidPrices = modules.filter((module) => !module.free).map(modulePrice).filter((price) => Number.isInteger(price) && price > 0);
  const priceRange = paidPrices.length ? `${formatPrice(Math.min(...paidPrices))} a ${formatPrice(Math.max(...paidPrices))}` : "consulte os módulos";
  setPageTitle("Início");
  return `<section class="hero">
    <div>
      <p class="eyebrow">VOCÊ CHEGOU AO BEARINFORCURSO</p>
      <h1>Chega mais${profile.name ? `, ${escapeHtml(profile.name)}` : ", amigo"}!</h1>
      <p>Se o computador ainda parece complicado, chegou ao lugar certo. Aqui ninguém é julgado nem apressado: vamos aprender passo a passo, com prática e explicações simples. Puxa uma cadeira — café passado, brasa acesa e a casa é sua.</p>
      <ul class="hero-highlights" aria-label="O que você encontra no curso">
        <li>Aulas práticas</li><li>Sem pressa</li><li>Do básico em diante</li>
      </ul>
      <div class="hero-actions">
        <a class="button button-secondary" href="${routeHref(startPath)}">Vamos começar</a>
        <a class="button button-quiet" href="${routeHref("/curso")}">Conhecer o curso</a>
      </div>
    </div>
    <div class="hero-art"><img src="./assets/images/bearinforcurso-brand.jpg" alt="Logo oficial BearInforCurso — cursos de tecnologia e dados" width="1408" height="768"></div>
  </section>
  <section class="section" id="como-funciona" aria-labelledby="how-heading">
    <div class="page-heading"><p class="eyebrow">SEM COMPLICAÇÃO</p><h2 id="how-heading">Aprender aqui é leve e prático</h2><p>Uma conversa de cada vez, com exemplos para experimentar no seu próprio computador.</p></div>
    <div class="card-grid course-info-grid">
      <article class="card course-info-card"><span class="card-icon" aria-hidden="true">01</span><h3>Passos curtos</h3><p>Aulas diretas, com uma ideia por vez. Você pode parar e voltar quando quiser.</p></article>
      <article class="card course-info-card"><span class="card-icon" aria-hidden="true">02</span><h3>Mão na massa</h3><p>Pratique com desafios tranquilos e dicas claras. Errar e tentar de novo faz parte.</p></article>
      <article class="card course-info-card"><span class="card-icon" aria-hidden="true">03</span><h3>Seu ritmo, seu progresso</h3><p>Acompanhe o que já aprendeu. Seu progresso fica neste dispositivo e pode sincronizar ao entrar na sua conta.</p></article>
    </div>
  </section>
  <section class="section" aria-labelledby="levels-heading">
    <div class="page-heading"><p class="eyebrow">TRILHAS POR NÍVEL</p><h2 id="levels-heading">Escolha por onde quer começar</h2><p>Os níveis são uma sugestão, não uma prova nem uma escada obrigatória. Siga sua curiosidade.</p></div>
    <div class="card-grid level-grid">
      <article class="level-card level-card-beginner"><span class="level-label">NÍVEL 1 · INICIANTE</span><h3>Primeiros passos</h3><p>Ganhe confiança com arquivos, atalhos e navegação mais segura.</p><span class="badge badge-free">Trilha 1 gratuita</span></article>
      <article class="level-card level-card-intermediate"><span class="level-label">NÍVEL 2 · INTERMEDIÁRIO</span><h3>Mais autonomia</h3><p>Pesquise melhor, organize seu navegador e crie documentos claros.</p><span class="badge">Trilhas 2 e 3</span></article>
      <article class="level-card level-card-enthusiast"><span class="level-label">NÍVEL 3 · ENTUSIASTA</span><h3>Explore por dentro</h3><p>Entenda nuvem, privacidade e cuidados que mantêm a tecnologia funcionando.</p><span class="badge">Trilha 4</span></article>
    </div>
  </section>
  <section class="section price-overview" aria-labelledby="price-heading">
    <div><p class="eyebrow">PREÇO SEM SURPRESA</p><h2 id="price-heading">Uma trilha grátis. O resto, no seu tempo.</h2><p>A primeira trilha é gratuita. As demais são compradas separadamente, em pagamento único e com acesso permanente — sem mensalidade.</p></div>
    <div class="price-overview-detail"><strong>${escapeHtml(priceRange)}</strong><span>por módulo pago, sem mensalidade</span><span class="price-status">${APP_CONFIG.features.payments ? "Checkout InfinitePay disponível" : "Checkout em configuração · sem cobrança ativa"}</span></div>
  </section>
  <section class="section" aria-labelledby="progress-heading">
    <div class="section-heading"><div><p class="eyebrow">SUA JORNADA</p><h2 id="progress-heading">Progresso geral</h2></div><a href="#/progresso">Detalhes</a></div>
    <article class="card">
      ${renderProgress(summary.percent, "Progresso geral do curso")}
      <div class="progress-summary"><span>${summary.completed} de ${summary.total} aulas concluídas</span><span>${summary.percent}%</span></div>
      ${next ? `<p class="muted">Próxima etapa: ${escapeHtml(next.lesson.title)}</p>` : ""}
    </article>
  </section>
  <section class="section learning-milestone" aria-labelledby="milestone-heading">
    <div><p class="eyebrow">MARCOS DE APRENDIZAGEM</p><h2 id="milestone-heading">${summary.completed ? "Sua prática está avançando" : "O próximo marco começa com a primeira aula"}</h2><p>${summary.completed ? `${summary.completed} aula${summary.completed === 1 ? "" : "s"} concluída${summary.completed === 1 ? "" : "s"} até aqui.` : "Conclua uma aula para registrar seu primeiro marco de domínio."}</p></div>
    <span class="milestone-mark" aria-label="${summary.completed ? "Primeira aula concluída" : "Nenhuma aula concluída ainda"}">${summary.completed ? "✓" : "01"}</span>
  </section>
  ${!profile.name && !onboardingSkipped ? `<section class="section card" aria-labelledby="onboarding-title"><p class="eyebrow">COMECE POR AQUI</p><h2 id="onboarding-title">Personalize sua trilha</h2><p>Seu nome e nível ficam salvos apenas neste dispositivo. Você pode pular esta etapa.</p><form id="onboarding-form" class="inline-form"><label class="form-field">Como podemos chamar você?<input name="name" maxlength="60" autocomplete="given-name" placeholder="Seu nome (opcional)"></label><label class="form-field">Seu nível hoje<select name="level"><option value="">Escolher depois</option><option value="iniciante">Estou começando</option><option value="intermediario">Já conheço o básico</option><option value="entusiasta">Quero explorar mais a fundo</option></select></label><button class="button button-primary" type="submit">Salvar preferências</button><button class="button button-outline" type="button" data-action="skip-onboarding">Agora não</button></form></section>` : ""}
  <section class="section" aria-labelledby="modules-heading">
    <div class="section-heading"><div><p class="eyebrow">CONHEÇA AS TRILHAS</p><h2 id="modules-heading">Escolha seu próximo passo</h2><p>Veja o conteúdo e o investimento de cada módulo.</p></div><a href="#/curso">Ver todas as trilhas</a></div>
    <div class="card-grid">${modules.map((module) => renderModuleCard(module, progress)).join("")}</div>
  </section>
  <section class="section support-strip"><div><p class="eyebrow">APOIE O PROJETO</p><h2>Ajude a criar novas aulas</h2><p>Contribuição voluntária pelo PIX, sem cobrança automática.</p></div><button class="button button-primary" type="button" data-action="pix">Ajude o desenvolvedor</button></section>`;
}

async function renderCourse() {
  const progress = await getProgress();
  setPageTitle("Trilhas");
  return `<header class="page-heading"><p class="eyebrow">BIBLIOTECA DE CONTEÚDOS</p><h1>Trilhas de informática</h1><p>Conteúdo prático para diferentes níveis. A primeira trilha está aberta gratuitamente.</p></header>
  <div class="price-notice" role="note">A primeira trilha é gratuita. Os demais módulos têm pagamento único e acesso permanente pelo checkout InfinitePay.</div>
  <div class="section card-grid">${getCourseModules().map((module) => renderModuleCard(module, progress)).join("")}</div>`;
}

async function renderModule(moduleId) {
  const module = findModule(moduleId);
  if (!module) return renderNotFound();
  const progress = await getProgress();
  const accessible = moduleAccessible(module);
  const priceCents = modulePrice(module);
  setPageTitle(module.title);
  const lessonItems = module.lessons.map((lesson) => {
    const saved = progress.lessons[lesson.id];
    const item = `<span>${escapeHtml(lesson.title)}</span><span class="muted">${saved?.completed ? "Concluída" : `${lesson.durationMinutes ?? 5} min`}</span>`;
    return `<li>${accessible ? `<a href="${routeHref(`/aula/${encodeURIComponent(lesson.id)}`)}">${item}</a>` : `<span class="lesson-disabled" aria-disabled="true">${item}</span>`}</li>`;
  }).join("");
  return `<a class="back-link" href="#/curso">← Todas as trilhas</a>
    <header class="page-heading"><p class="eyebrow">TRILHA ${String(module.order).padStart(2, "0")}</p><h1>${escapeHtml(module.title)}</h1><p>${escapeHtml(module.description)}</p></header>
    <section class="module-detail-grid"><div class="card"><h2>Sobre esta trilha</h2><p>${escapeHtml(module.shortDescription)}</p><span class="badge ${accessible ? "badge-free" : "badge-locked"}">${module.free ? "Gratuita" : accessible ? "Acesso liberado" : "Prévia aberta"}</span></div>
    ${accessible ? "" : `<aside class="card purchase-card"><p class="eyebrow">ACESSO PAGO</p><h2>Continue aprendendo</h2><p>${priceCents ? `Acesso permanente por ${formatPrice(priceCents)} em pagamento único.` : "O preço não está disponível agora."} O checkout usa a InfinitePay; a liberação acontece após confirmação no servidor.</p>${APP_CONFIG.features.payments ? `<button class="button button-primary" type="button" data-action="buy-module" data-module-id="${escapeHtml(module.id)}">Comprar acesso</button>` : `<button class="button button-outline" type="button" disabled>Checkout em configuração</button>`}${!getAuthSession()?.access_token ? `<p><a href="${routeHref("/login")}">Entre na sua conta</a> antes de comprar.</p>` : ""}</aside>`}</section>
    <section class="section"><h2>Aulas desta trilha</h2><ol class="lesson-list">${lessonItems}</ol></section>`;
}

async function renderLesson(lessonId) {
  const found = findLesson(lessonId);
  if (!found) return renderNotFound();
  const { lesson, module } = found;
  if (!moduleAccessible(module)) {
    setPageTitle("Acesso à trilha");
    return `<section class="locked-state card"><p class="eyebrow">ACESSO PAGO</p><h1>Esta aula faz parte de uma trilha paga</h1><p>O acesso é liberado após confirmação do pagamento pelo servidor.</p><a class="button button-primary" href="${routeHref(`/modulo/${encodeURIComponent(module.id)}`)}">Ver opções da trilha</a></section>`;
  }
  const saved = await getLessonProgress(lesson.id);
  if (appState.lessonId !== lesson.id) {
    appState.lessonId = lesson.id;
    appState.cardIndex = saved?.completed ? 0 : Math.min(saved?.card ?? 0, lesson.cards.length - 1);
  }
  const cardIndex = Math.max(0, Math.min(appState.cardIndex, lesson.cards.length - 1));
  const card = lesson.cards[cardIndex];
  setPageTitle(lesson.title);
  const percent = Math.round(((cardIndex + 1) / lesson.cards.length) * 100);
  const audio = lesson.audioScript ? `<div class="audio-controls"><button class="button button-outline" type="button" data-action="speak-audio" aria-pressed="false">Ouvir roteiro</button><label>Velocidade <select aria-label="Velocidade da narração" data-action="speech-rate"><option value="1">1x</option><option value="1.25">1,25x</option><option value="1.5">1,5x</option></select></label><span class="sr-only" id="speech-status" aria-live="polite"></span></div>` : "";
  const previous = cardIndex > 0 ? `<button class="button button-outline" type="button" data-action="previous-card">← Anterior</button>` : `<a class="button button-outline" href="${routeHref(`/modulo/${encodeURIComponent(module.id)}`)}">← Trilha</a>`;
  const next = card.type === "conclusion" ? `<button class="button button-secondary" type="button" data-action="complete-lesson">Concluir aula</button>` : `<button class="button button-primary" type="button" data-action="next-card">Próxima etapa →</button>`;
  return `<div class="lesson-layout" data-lesson-id="${escapeHtml(lesson.id)}">
    <a class="back-link" href="${routeHref(`/modulo/${encodeURIComponent(module.id)}`)}">← ${escapeHtml(module.title)}</a>
    <header class="lesson-topline"><div><p class="eyebrow">${escapeHtml(lesson.subtitle ?? module.title)}</p><h1>${escapeHtml(lesson.title)}</h1><p class="muted">Objetivo: ${escapeHtml(lesson.objective)}</p></div><span class="badge">${lesson.durationMinutes ?? 5} min</span></header>
    ${renderProgress(percent, `Progresso da aula ${lesson.title}`)}
    <div class="progress-summary"><span>Etapa ${cardIndex + 1} de ${lesson.cards.length}</span><span>${percent}%</span></div>
    ${audio}
    <article class="lesson-panel" aria-live="polite" tabindex="-1">${renderLessonCard(card, cardIndex, lesson.cards.length)}</article>
    <nav class="lesson-navigation" aria-label="Etapas da aula">${previous}${next}</nav>
  </div>`;
}

async function renderProgressPage() {
  const lessons = allLessons();
  const progress = await getProgress();
  const summary = await getOverallProgress(lessons);
  setPageTitle("Meu progresso");
  const rows = lessons.map(({ lesson, module }) => {
    const result = progress.lessons[lesson.id];
    const accessible = moduleAccessible(module);
    return `<li class="progress-row"><div><strong>${escapeHtml(lesson.title)}</strong><span class="muted"> · ${escapeHtml(module.title)}</span></div><span class="badge">${result?.completed ? "Concluída" : result ? `${result.percent}%` : accessible ? "Não iniciada" : "Prévia"}</span>${renderProgress(result?.percent ?? 0, `Progresso em ${lesson.title}`)}</li>`;
  }).join("");
  return `<header class="page-heading"><p class="eyebrow">SUA JORNADA</p><h1>Meu progresso</h1><p>O progresso é salvo neste dispositivo e pode ser retomado a qualquer momento.</p></header>
    <section class="progress-panel progress-overview"><div class="stat"><strong>${summary.percent}%</strong><span>progresso</span></div><div class="stat"><strong>${summary.completed}</strong><span>aulas concluídas</span></div><div class="stat"><strong>${summary.started}</strong><span>aulas iniciadas</span></div></section>
    <section class="section"><h2>Etapas do curso</h2><ul class="progress-list">${rows}</ul></section>`;
}

function renderProfile() {
  const profile = getLocalProfile();
  const session = getAuthSession();
  setPageTitle("Meu perfil");
  return `<header class="page-heading"><p class="eyebrow">PREFERÊNCIAS LOCAIS</p><h1>Meu perfil</h1><p>Este perfil só personaliza sua experiência neste navegador; não é uma conta autenticada.</p></header>
    <form id="profile-form" class="profile-panel">
      <label class="form-field">Nome<input name="name" maxlength="60" autocomplete="given-name" value="${escapeHtml(profile.name)}"></label>
      <label class="form-field">Nível de conhecimento<select name="level"><option value="">Escolher depois</option><option value="iniciante" ${profile.level === "iniciante" ? "selected" : ""}>Iniciante</option><option value="intermediario" ${profile.level === "intermediario" ? "selected" : ""}>Intermediário</option><option value="entusiasta" ${profile.level === "entusiasta" ? "selected" : ""}>Entusiasta</option></select></label>
      <button class="button button-primary" type="submit">Salvar perfil neste dispositivo</button>
      <button class="button button-outline" type="button" data-action="clear-profile">Limpar perfil local</button>
          <p class="muted">${authStatus().connected ? "Conta online configurada. O perfil de aprendizagem continua salvo neste dispositivo." : "A autenticação online está desativada até que o Supabase seja configurado."}</p>
      ${session?.user?.email ? `<p>Conta online: <strong>${escapeHtml(session.user.email)}</strong></p><button class="button button-outline" type="button" data-action="sign-out">Sair da conta online</button>` : ""}
      <a href="#/login">Configuração de conta</a>
    </form>`;
}

function authReturnPath(query) {
  const candidate = safeLessonRoute(query instanceof URLSearchParams ? query.get("next") : query);
  if (!candidate) return null;
  const lessonId = parseRoute(`#${candidate}`).params.id;
  return findLesson(lessonId) ? candidate : null;
}

function renderAuthPage(page, query) {
  const labels = {
    login: ["Entrar", "Use sua conta para sincronizar o progresso entre dispositivos."],
    cadastro: ["Criar conta", "Faça seu cadastro para começar a primeira aula. Você pode continuar no seu ritmo depois."],
    "recuperar-senha": ["Recuperar acesso", "Informe seu e-mail para receber um link seguro."],
    "redefinir-senha": ["Redefinir senha", "Escolha uma nova senha para sua conta."],
  };
  const [title, message] = labels[page] ?? labels.login;
  const configured = authStatus().connected;
  const nextPath = authReturnPath(query);
  const nextParam = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";
  setPageTitle(title);
  const form = configured ? `<form id="auth-form" data-auth-action="${escapeHtml(page)}">
      ${page === "cadastro" ? `<label class="form-field">Nome<input name="name" maxlength="60" autocomplete="name"></label>` : ""}
      ${page !== "redefinir-senha" ? `<label class="form-field">E-mail<input name="email" type="email" required autocomplete="email"></label>` : ""}
      ${page === "redefinir-senha" || page === "login" || page === "cadastro" ? `<div class="form-field"><label for="auth-password">${page === "redefinir-senha" ? "Nova senha" : "Senha"}</label><div class="password-input"><input id="auth-password" name="password" type="password" required ${page !== "login" ? `minlength="8"` : ""} autocomplete="${page === "login" ? "current-password" : "new-password"}"><button class="password-toggle" type="button" data-action="toggle-password" data-password-target="auth-password" aria-label="Mostrar senha" aria-pressed="false" title="Mostrar senha"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle><path class="password-toggle-slash" d="m3 3 18 18"></path></svg></button></div></div>` : ""}
      ${nextPath ? `<input type="hidden" name="next" value="${escapeHtml(nextPath)}">` : ""}
      <button class="button button-primary" type="submit">${escapeHtml(title)}</button>
      ${page === "login" ? `<a href="${routeHref(`/recuperar-senha${nextParam}`)}">Esqueci minha senha</a><a href="${routeHref(`/cadastro${nextParam}`)}">Criar conta</a>` : page === "cadastro" ? `<a href="${routeHref(`/login${nextParam}`)}">Já tenho conta? Entrar</a><a href="${routeHref(`/recuperar-senha${nextParam}`)}">Esqueci minha senha</a>` : `<a href="${routeHref(`/login${nextParam}`)}">Voltar para entrar</a>`}
    </form>` : `<div class="alert-box" role="status">${escapeHtml(message)} Configure somente URL e chave anon pública em <code>js/public-config.js</code>. Nunca use service role no navegador.</div>`;
  return `<section class="auth-panel card"><p class="eyebrow">CONTA ONLINE</p><h1>${escapeHtml(title)}</h1><p>${escapeHtml(message)}</p>${form}<p id="auth-feedback" role="status" aria-live="polite"></p>${page === "login" ? `<p class="muted">Seu progresso continua salvo neste dispositivo. Para iniciar uma aula, entre ou crie sua conta.</p>` : page === "cadastro" ? `<p class="muted">A conta é necessária para iniciar as aulas. O progresso também fica salvo neste dispositivo.</p>` : ""}</section>`;
}

function renderHotspotEditor(lesson) {
  const cards = lesson?.cards ?? [];
  if (!cards.length) return `<p class="muted">Adicione etapas à aula antes de editar hotspots.</p>`;
  adminHotspotCardIndex = Math.max(0, Math.min(adminHotspotCardIndex, cards.length - 1));
  const card = cards[adminHotspotCardIndex];
  const hotspots = Array.isArray(card.hotspots) ? card.hotspots : [];
  adminHotspotIndex = hotspots.length ? Math.max(0, Math.min(adminHotspotIndex, hotspots.length - 1)) : -1;
  const image = card.visual === "keyboard" ? "./assets/images/keyboard-demo.svg" : "./assets/icons/bearinforcurso-mark.png";
  const selected = hotspots[adminHotspotIndex];
  return `<div class="hotspot-editor">
    <label class="form-field">Etapa<select id="hotspot-card-select">${cards.map((item, index) => `<option value="${index}" ${index === adminHotspotCardIndex ? "selected" : ""}>${index + 1}. ${escapeHtml(item.title)}</option>`).join("")}</select></label>
    <div id="hotspot-editor-stage" class="hotspot-editor-stage" data-card-index="${adminHotspotCardIndex}" role="group" tabindex="0" aria-label="Imagem interativa. Clique para criar um ponto; arraste um ponto para reposicionar.">
      <img src="${image}" alt="">
      ${hotspots.map((hotspot, index) => `<button class="hotspot-editor-marker" type="button" aria-label="Editar ${escapeHtml(hotspot.title || `ponto ${index + 1}`)}" aria-pressed="${index === adminHotspotIndex}" data-hotspot-index="${index}" style="left:${hotspot.x}%;top:${hotspot.y}%">${index + 1}</button>`).join("")}
    </div>
    <p class="muted">Clique na imagem para adicionar um ponto. Arraste os marcadores para ajustar a posição.</p>
    ${selected ? `<div id="hotspot-fields" class="hotspot-fields" data-hotspot-index="${adminHotspotIndex}">
      <label class="form-field">Título<input name="title" maxlength="80" value="${escapeHtml(selected.title ?? "")}"></label>
      <label class="form-field">Explicação<textarea name="text" rows="3" maxlength="700">${escapeHtml(selected.text ?? "")}</textarea></label>
      <div class="hotspot-coordinate-fields"><label class="form-field">X (%)<input name="x" type="number" min="0" max="100" step="0.1" value="${Number(selected.x)}"></label><label class="form-field">Y (%)<input name="y" type="number" min="0" max="100" step="0.1" value="${Number(selected.y)}"></label></div>
      <div class="admin-actions"><button class="button button-outline" type="button" data-action="duplicate-hotspot">Duplicar</button><button class="button button-outline" type="button" data-action="move-hotspot-up">↑ Ordenar</button><button class="button button-outline" type="button" data-action="move-hotspot-down">↓ Ordenar</button><button class="button button-danger" type="button" data-action="delete-hotspot">Excluir ponto</button></div>
    </div>` : `<p class="muted">Nenhum ponto nesta etapa ainda.</p>`}
  </div>`;
}

function firstHotspotCardIndex(lesson) {
  const index = lesson?.cards?.findIndex((card) => card.hotspots?.length) ?? -1;
  return Math.max(0, index);
}

function getAdminLessonDraft() {
  return JSON.parse(document.querySelector("#lesson-json")?.value ?? "{}");
}

function refreshHotspotEditor() {
  const target = document.querySelector("#hotspot-editor");
  if (!target) return;
  try {
    target.innerHTML = renderHotspotEditor(getAdminLessonDraft());
  } catch {
    target.textContent = "Corrija o JSON da aula para editar os pontos interativos.";
  }
}

function saveHotspotDraft(lesson) {
  const textarea = document.querySelector("#lesson-json");
  textarea.value = JSON.stringify(lesson, null, 2);
  refreshHotspotEditor();
}

function addHotspotAt(stage, clientX, clientY) {
  const bounds = stage.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const lesson = getAdminLessonDraft();
  const cardIndex = Number(stage.dataset.cardIndex);
  const card = lesson.cards?.[cardIndex];
  if (!card) throw new Error("Escolha uma etapa válida antes de adicionar um hotspot.");
  card.visual ??= "keyboard";
  card.hotspots ??= [];
  const hotspot = {
    x: Math.round(Math.max(0, Math.min(100, ((clientX - bounds.left) / bounds.width) * 100)) * 10) / 10,
    y: Math.round(Math.max(0, Math.min(100, ((clientY - bounds.top) / bounds.height) * 100)) * 10) / 10,
    title: `Ponto ${card.hotspots.length + 1}`,
    text: "Descreva o elemento destacado.",
    order: card.hotspots.length + 1,
  };
  card.hotspots.push(hotspot);
  adminHotspotCardIndex = cardIndex;
  adminHotspotIndex = card.hotspots.length - 1;
  saveHotspotDraft(lesson);
  toast("Ponto interativo adicionado ao rascunho. Complete título e explicação.");
}

function updateHotspotFieldValues() {
  const fields = document.querySelector("#hotspot-fields");
  if (!fields) return;
  const lesson = getAdminLessonDraft();
  const card = lesson.cards?.[adminHotspotCardIndex];
  const hotspot = card?.hotspots?.[Number(fields.dataset.hotspotIndex)];
  if (!hotspot) return;
  for (const name of ["title", "text"]) {
    const field = fields.querySelector(`[name="${name}"]`);
    if (field) hotspot[name] = field.value;
  }
  for (const name of ["x", "y"]) {
    const field = fields.querySelector(`[name="${name}"]`);
    if (field && field.value !== "") hotspot[name] = Number(field.value);
  }
  const textarea = document.querySelector("#lesson-json");
  textarea.value = JSON.stringify(lesson, null, 2);
}

function handleHotspotAction(action, button) {
  const lesson = getAdminLessonDraft();
  const card = lesson.cards?.[adminHotspotCardIndex];
  const hotspots = card?.hotspots ?? [];
  const selectedIndex = Number(document.querySelector("#hotspot-fields")?.dataset.hotspotIndex ?? -1);
  if (action === "select-hotspot") {
    adminHotspotIndex = Number(button.dataset.hotspotIndex);
    refreshHotspotEditor();
    return;
  }
  if (selectedIndex < 0 || !hotspots[selectedIndex]) throw new Error("Selecione um ponto interativo primeiro.");
  if (action === "duplicate-hotspot") {
    hotspots.splice(selectedIndex + 1, 0, { ...hotspots[selectedIndex], order: selectedIndex + 2, title: `${hotspots[selectedIndex].title} (cópia)` });
    adminHotspotIndex = selectedIndex + 1;
  } else if (action === "delete-hotspot") {
    hotspots.splice(selectedIndex, 1);
    adminHotspotIndex = Math.max(0, selectedIndex - 1);
  } else if (action === "move-hotspot-up" && selectedIndex > 0) {
    [hotspots[selectedIndex - 1], hotspots[selectedIndex]] = [hotspots[selectedIndex], hotspots[selectedIndex - 1]];
    adminHotspotIndex = selectedIndex - 1;
  } else if (action === "move-hotspot-down" && selectedIndex < hotspots.length - 1) {
    [hotspots[selectedIndex + 1], hotspots[selectedIndex]] = [hotspots[selectedIndex], hotspots[selectedIndex + 1]];
    adminHotspotIndex = selectedIndex + 1;
  }
  hotspots.forEach((hotspot, index) => { hotspot.order = index + 1; });
  saveHotspotDraft(lesson);
}

function renderAdmin() {
  const modules = getCourseModules();
  const selectedModule = modules[0];
  const selectedLesson = selectedModule?.lessons[0];
  adminHotspotCardIndex = firstHotspotCardIndex(selectedLesson);
  adminHotspotIndex = 0;
  setPageTitle("Administração local");
  const moduleOptions = modules.map((module) => `<option value="${escapeHtml(module.id)}">${escapeHtml(module.title)}</option>`).join("");
  const lessonOptions = (selectedModule?.lessons ?? []).map((lesson) => `<option value="${escapeHtml(lesson.id)}">${escapeHtml(lesson.title)}</option>`).join("");
  const preview = adminPreviewId ? findLesson(adminPreviewId)?.lesson : null;
  return `<header class="page-heading"><p class="eyebrow">FERRAMENTAS LOCAIS</p><h1>Painel de conteúdo</h1><p>Editor de rascunhos neste navegador. Não publica nem altera dados remotos.</p></header>
    <div class="alert-box" role="note"><strong>Modo local.</strong> Não há administrador provisionado. Este painel apenas edita dados locais e não concede privilégios nem publica conteúdo no Supabase.</div>
    <div class="admin-grid section">
      <section class="admin-panel"><h2>Conteúdo</h2><label class="form-field">Módulo<select id="admin-module-select">${moduleOptions}</select></label><label class="form-field">Aula<select id="admin-lesson-select">${lessonOptions}</select></label>
        <button class="button button-outline" type="button" data-action="load-lesson-json">Carregar JSON da aula</button>
        <label class="form-field">Novo módulo<input id="new-module-title" maxlength="90" placeholder="Ex.: Criatividade digital"></label><button class="button button-outline" type="button" data-action="create-module">Criar módulo de rascunho</button>
        <label class="form-field">Nova aula<input id="new-lesson-title" maxlength="90" placeholder="Ex.: Primeiros passos"></label><button class="button button-outline" type="button" data-action="create-lesson">Criar aula de rascunho</button>
        <div class="admin-actions"><button class="button button-outline" type="button" data-action="export-content">Exportar JSON</button><label class="button button-outline file-button">Importar JSON<input type="file" id="content-import-file" accept="application/json,.json" hidden></label></div>
      </section>
      <section class="admin-panel"><h2>Editor seguro de aula</h2><p>O conteúdo é validado antes de ser guardado. Texto inserido é escapado ao apresentar.</p><label class="form-field" for="lesson-json">Aula em JSON</label><textarea id="lesson-json" rows="20" spellcheck="false">${escapeHtml(JSON.stringify(selectedLesson ?? {}, null, 2))}</textarea><button class="button button-primary" type="button" data-action="save-lesson-json">Validar e guardar rascunho</button><p id="admin-feedback" role="status" aria-live="polite"></p>
        <h3>Editor visual de hotspots</h3><div id="hotspot-editor">${renderHotspotEditor(selectedLesson)}</div>
      </section>
    </div>
    ${preview ? `<section class="section admin-panel"><h2>Prévia como estudante: ${escapeHtml(preview.title)}</h2>${preview.cards.map((card, index) => `<article class="lesson-panel preview-card">${renderLessonCard(card, index, preview.cards.length)}</article>`).join("")}</section>` : `<section class="section"><button class="button button-outline" type="button" data-action="preview-lesson">Pré-visualizar aula selecionada</button></section>`}`;
}

function renderAbout() {
  setPageTitle("Sobre");
  return `<section class="about-panel card"><p class="eyebrow">IDENTIDADE DO PROJETO</p><h1>Sobre o BearInforCurso</h1><p>Um espaço de aprendizagem prática, acolhedora e acessível para explorar informática.</p><dl><dt>Identificador público do projeto</dt><dd><code>${APP_CONFIG.ownerId}</code></dd><dt>Versão</dt><dd>${escapeHtml(APP_CONFIG.version)}</dd><dt>Modo de execução</dt><dd>Local, com progresso neste dispositivo; integrações remotas desativadas.</dd></dl><button class="button button-primary" type="button" data-action="pix">Ajude o desenvolvedor</button></section>`;
}

function renderNotFound() {
  setPageTitle("Página não encontrada");
  return `<section class="card"><p class="eyebrow">404</p><h1>Não encontramos esta página</h1><p>Talvez ela tenha mudado de lugar.</p><a class="button button-primary" href="#/inicio">Voltar ao início</a></section>`;
}

async function renderRoute() {
  const route = parseRoute();
  try {
    if (route.name === "aula" && findLesson(route.params.id) && !getAuthSession()?.access_token) {
      navigate(`/cadastro?next=${encodeURIComponent(route.path)}`);
      return;
    }
    const view = await ({
      inicio: renderHome,
      "": renderHome,
      curso: renderCourse,
      modulo: () => renderModule(route.params.id),
      aula: () => renderLesson(route.params.id),
      progresso: renderProgressPage,
      perfil: renderProfile,
      login: () => renderAuthPage("login", route.query),
      cadastro: () => renderAuthPage("cadastro", route.query),
      "recuperar-senha": () => renderAuthPage("recuperar-senha", route.query),
      "redefinir-senha": () => renderAuthPage("redefinir-senha", route.query),
      "pagamento-retorno": renderPaymentReturn,
      admin: renderAdmin,
      sobre: renderAbout,
    }[route.name] ?? renderNotFound)();
    main.innerHTML = view;
    main.focus({ preventScroll: true });
    document.querySelectorAll(".primary-nav a").forEach((link) => {
      if (link.dataset.route === route.path || (route.name === "inicio" && link.dataset.route === "/inicio")) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.querySelector("#primary-nav")?.classList.remove("is-open");
    document.querySelector("#mobile-menu-toggle")?.setAttribute("aria-expanded", "false");
    if (route.name === "aula") saveProgressAndSync(route.params.id, appState.cardIndex, findLesson(route.params.id)?.lesson.cards.length ?? 1).catch((error) => console.warn("Não foi possível salvar o progresso local.", error));
  } catch (error) {
    console.error("Falha ao renderizar a página.", error);
    main.innerHTML = `<section class="card" role="alert"><h1>Não foi possível carregar esta página</h1><p>Seu progresso salvo continua neste dispositivo. Tente novamente ou volte ao início.</p><button class="button button-primary" data-action="retry">Tentar novamente</button><a class="button button-outline" href="#/inicio">Voltar ao início</a></section>`;
  }
}

async function renderPaymentReturn() {
  await hydrateRemoteEntitlements();
  setPageTitle("Retorno do pagamento");
  const pendingModuleId = sessionStorage.getItem("bearinforcurso:pending-checkout-module");
  const pendingModule = pendingModuleId ? findModule(pendingModuleId) : null;
  if (pendingModule && moduleAccessible(pendingModule)) {
    sessionStorage.removeItem("bearinforcurso:pending-checkout-module");
    return `<section class="card"><p class="eyebrow">INFINITEPAY</p><h1>Pagamento confirmado</h1><p>O acesso à trilha ${escapeHtml(pendingModule.title)} foi liberado pela confirmação do servidor.</p><a class="button button-primary" href="${routeHref(`/modulo/${encodeURIComponent(pendingModule.id)}`)}">Abrir trilha</a></section>`;
  }
  return `<section class="card"><p class="eyebrow">INFINITEPAY</p><h1>Estamos confirmando seu pagamento</h1><p>A confirmação é feita diretamente com a InfinitePay; os parâmetros de retorno do navegador não liberam conteúdo. Atualize esta página em instantes para consultar seu acesso.</p><button class="button button-primary" type="button" data-action="refresh-entitlements">Atualizar acesso</button><a class="button button-outline" href="${routeHref("/curso")}">Voltar às trilhas</a></section>`;
}

function setAdminFeedback(message) {
  const target = document.querySelector("#admin-feedback");
  if (target) target.textContent = message;
}

async function changeCard(direction) {
  const found = findLesson(appState.lessonId);
  if (!found) return;
  const nextIndex = Math.max(0, Math.min(appState.cardIndex + direction, found.lesson.cards.length - 1));
  if (nextIndex === appState.cardIndex) return;
  appState.cardIndex = nextIndex;
  try {
    await saveProgressAndSync(found.lesson.id, appState.cardIndex, found.lesson.cards.length);
  } catch (error) {
    toast("Não foi possível salvar agora; sua última etapa salva continua disponível.");
    console.warn("Falha ao salvar progresso.", error);
  }
  await renderRoute();
  document.querySelector(".lesson-panel")?.focus({ preventScroll: true });
}

async function completeLesson() {
  const found = findLesson(appState.lessonId);
  if (!found) return;
  await saveLessonProgress(found.lesson.id, found.lesson.cards.length - 1, found.lesson.cards.length, true);
  queueProgressSync(await getProgress());
  toast("Aula concluída. Seu progresso foi salvo neste dispositivo.");
  appState.lessonId = null;
  navigate("/progresso");
}

async function saveProgressAndSync(lessonId, cardIndex, totalCards, completed = false) {
  const saved = await saveLessonProgress(lessonId, cardIndex, totalCards, completed);
  queueProgressSync(await getProgress());
  return saved;
}

function queueProgressSync(progress) {
  if (!authStatus().connected || !getAuthSession()?.access_token) return;
  pendingProgressSync = progress;
  if (!navigator.onLine) return;
  window.clearTimeout(progressSyncTimer);
  progressSyncTimer = window.setTimeout(async () => {
    const snapshot = pendingProgressSync;
    if (!snapshot) return;
    try {
      await saveRemoteProgress(snapshot);
      if (pendingProgressSync === snapshot) pendingProgressSync = null;
      syncWarningShown = false;
    } catch (error) {
      console.warn("Progresso salvo localmente; sincronização remota pendente.", error);
      if (!syncWarningShown) toast("Seu progresso está salvo neste dispositivo. A sincronização online será tentada novamente.");
      syncWarningShown = true;
    }
  }, 900);
}

async function hydrateRemoteProgress() {
  if (!authStatus().connected || !getAuthSession()?.access_token) return;
  try {
    const remoteLessons = await loadRemoteProgress();
    if (!remoteLessons) return;
    const local = await getProgress();
    const merged = { ...local, lessons: { ...remoteLessons } };
    let localIsNewer = false;
    for (const [lessonId, localEntry] of Object.entries(local.lessons ?? {})) {
      const remoteEntry = merged.lessons[lessonId];
      if (!remoteEntry || String(localEntry.updatedAt) >= String(remoteEntry.updatedAt)) {
        merged.lessons[lessonId] = localEntry;
        if (!remoteEntry || String(localEntry.updatedAt) > String(remoteEntry.updatedAt)) localIsNewer = true;
      }
    }
    merged.updatedAt = new Date().toISOString();
    await storage.set("progress", merged);
    if (localIsNewer) queueProgressSync(merged);
  } catch (error) {
    console.warn("Não foi possível recuperar a cópia online do progresso; o curso local continua disponível.", error);
  }
}

async function hydrateRemoteCatalog() {
  if (!authStatus().connected) return;
  try {
    appState.catalogPrices = await loadPublicCatalogPrices();
  } catch (error) {
    console.warn("Não foi possível atualizar o catálogo remoto.", error);
  }
}

async function hydrateRemoteEntitlements() {
  if (!authStatus().connected || !getAuthSession()?.access_token) {
    appState.entitlements = { fullCourse: false, modules: [] };
    return;
  }
  try {
    appState.entitlements = await loadRemoteEntitlements();
  } catch (error) {
    console.warn("Não foi possível atualizar os acessos da conta.", error);
    appState.entitlements = { fullCourse: false, modules: [] };
  }
}

function saveProfileFromForm(form) {
  const values = new FormData(form);
  updateLocalProfile({ name: values.get("name"), level: values.get("level") });
  preferences.set("onboardingSkipped", false);
  toast("Preferências salvas neste dispositivo.");
  renderRoute();
}

function persistCourse(modules) {
  const problems = validateCourse(modules);
  if (problems.length) throw new Error(problems.slice(0, 5).join(" "));
  setCourseModules(modules);
  return storage.set("course-content", modules);
}

function slugify(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
}

function exportCourse() {
  const blob = new Blob([JSON.stringify({ ownerId: APP_CONFIG.ownerId, exportedAt: new Date().toISOString(), modules: getCourseModules() }, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "bearinforcurso-conteudo.json";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  toast("Conteúdo exportado. Nenhum dado pessoal ou segredo foi incluído.");
}

async function importCourse(file) {
  if (!file || file.size > 2_000_000) throw new Error("Escolha um arquivo JSON de até 2 MB.");
  if (!window.confirm("Importar este rascunho substituirá o conteúdo salvo neste navegador. Deseja continuar?")) return;
  const data = JSON.parse(await file.text());
  const modules = Array.isArray(data) ? data : data.modules;
  const problems = validateCourse(modules);
  if (problems.length) throw new Error(problems.slice(0, 5).join(" "));
  await persistCourse(modules);
  toast("Rascunho local importado e validado.");
  await renderRoute();
}

async function handleAdminAction(action) {
  const modules = structuredClone(getCourseModules());
  const moduleId = document.querySelector("#admin-module-select")?.value;
  const lessonId = document.querySelector("#admin-lesson-select")?.value;
  const module = modules.find((item) => item.id === moduleId);
  const lessonIndex = module?.lessons.findIndex((item) => item.id === lessonId) ?? -1;
  if (action === "load-lesson-json") {
    const lesson = module?.lessons.find((item) => item.id === lessonId);
    document.querySelector("#lesson-json").value = JSON.stringify(lesson ?? {}, null, 2);
    adminHotspotCardIndex = firstHotspotCardIndex(lesson);
    adminHotspotIndex = 0;
    refreshHotspotEditor();
    return;
  }
  if (action === "save-lesson-json") {
    const changed = JSON.parse(document.querySelector("#lesson-json").value);
    const problems = validateCourse(modules.map((item) => item.id === moduleId
      ? { ...item, lessons: item.lessons.map((existing) => existing.id === lessonId ? changed : existing) }
      : item));
    if (problems.length) throw new Error(problems.slice(0, 5).join(" "));
    module.lessons[lessonIndex] = changed;
    await persistCourse(modules);
    setAdminFeedback("Aula validada e salva como rascunho local.");
    return renderRoute();
  }
  if (action === "create-module") {
    const title = document.querySelector("#new-module-title").value.trim();
    const id = `modulo_${slugify(title).replace(/-/g, "_")}`;
    if (!title) throw new Error("Informe o título do módulo.");
    if (modules.some((item) => item.id === id)) throw new Error("Já existe um módulo com esse nome.");
    modules.push({ id, order: modules.length + 1, title, shortDescription: "Rascunho local.", description: "Conteúdo em edição.", free: false, priceCents: null, active: false, lessons: [{ id: `aula-${slugify(title) || "rascunho"}`, title: "Primeira aula", subtitle: "Rascunho", objective: "Defina o objetivo de aprendizagem.", durationMinutes: 5, cards: [{ type: "opening", title: "Abertura", text: "Apresente o tema da aula." }, { type: "conclusion", title: "Conclusão", text: "Resuma o aprendizado." }] }] });
    await persistCourse(modules);
    setAdminFeedback("Módulo e aula de rascunho criados neste dispositivo.");
    return renderRoute();
  }
  if (action === "create-lesson") {
    const title = document.querySelector("#new-lesson-title").value.trim();
    if (!title || !module) throw new Error("Escolha um módulo e informe o título da aula.");
    const id = `aula-${slugify(title) || "rascunho"}`;
    if (module.lessons.some((item) => item.id === id)) throw new Error("Já existe uma aula com esse nome neste módulo.");
    module.lessons.push({ id, title, subtitle: "Rascunho", objective: "Defina o objetivo de aprendizagem.", durationMinutes: 5, cards: [{ type: "opening", title: "Abertura", text: "Apresente o tema da aula." }, { type: "conclusion", title: "Conclusão", text: "Resuma o aprendizado." }] });
    await persistCourse(modules);
    setAdminFeedback("Aula de rascunho criada neste dispositivo.");
    return renderRoute();
  }
}

async function handleAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  try {
    switch (action) {
      case "pix": openSupportModal(); break;
      case "close-modal": closeModal(); break;
      case "copy-pix": await copyPixCode(); break;
      case "toggle-password": {
        const input = document.getElementById(button.dataset.passwordTarget);
        if (!(input instanceof HTMLInputElement)) break;
        const visible = input.type === "password";
        input.type = visible ? "text" : "password";
        button.setAttribute("aria-pressed", String(visible));
        button.setAttribute("aria-label", visible ? "Ocultar senha" : "Mostrar senha");
        button.title = visible ? "Ocultar senha" : "Mostrar senha";
        break;
      }
      case "previous-card": await changeCard(-1); break;
      case "next-card": await changeCard(1); break;
      case "complete-lesson": await completeLesson(); break;
      case "retry": await renderRoute(); break;
      case "skip-onboarding": preferences.set("onboardingSkipped", true); toast("Tudo bem: você pode personalizar depois."); await renderRoute(); break;
      case "payment-info": toast("Os pagamentos são confirmados no servidor antes da liberação do acesso."); break;
      case "buy-module": {
        if (!getAuthSession()?.access_token) {
          navigate("/login");
          throw new Error("Entre na sua conta antes de comprar.");
        }
        button.disabled = true;
        try {
          const checkoutUrl = await createCheckoutLink(button.dataset.moduleId);
          sessionStorage.setItem("bearinforcurso:pending-checkout-module", button.dataset.moduleId);
          window.location.assign(checkoutUrl);
        } catch (error) {
          button.disabled = false;
          throw error;
        }
        break;
      }
      case "refresh-entitlements":
        await hydrateRemoteEntitlements();
        await renderRoute();
        break;
      case "clear-profile": updateLocalProfile({ name: "", level: "" }); toast("Perfil local removido."); await renderRoute(); break;
      case "sign-out": await signOut(); appState.entitlements = { fullCourse: false, modules: [] }; toast("Você saiu da conta online."); await renderRoute(); break;
      case "hotspot": {
        const feedback = document.querySelector("#hotspot-feedback");
        if (feedback) feedback.textContent = `${button.dataset.hotspotTitle}: ${button.dataset.hotspotText}`;
        break;
      }
      case "select-hotspot":
      case "duplicate-hotspot":
      case "delete-hotspot":
      case "move-hotspot-up":
      case "move-hotspot-down":
        handleHotspotAction(action, button);
        break;
      case "challenge-complete": toast(button.checked ? "Prática marcada. Avance quando estiver pronto." : "Prática desmarcada."); break;
      case "speak-audio": toggleSpeech(button); break;
      case "export-content": exportCourse(); break;
      case "load-lesson-json":
      case "save-lesson-json":
      case "create-module":
      case "create-lesson": await handleAdminAction(action); break;
      case "preview-lesson": {
        const lessonId = document.querySelector("#admin-lesson-select")?.value;
        if (!findLesson(lessonId)) throw new Error("Selecione uma aula válida para pré-visualizar.");
        adminPreviewId = lessonId;
        await renderRoute();
        break;
      }
      default: break;
    }
  } catch (error) {
    const safeMessage = error instanceof SyntaxError ? "O JSON está inválido. Revise as aspas e a estrutura." : error.message;
    setAdminFeedback(safeMessage);
    toast(safeMessage || "Não foi possível concluir esta ação.");
  }
}

function toggleSpeech(button) {
  const lesson = findLesson(appState.lessonId)?.lesson;
  if (!lesson?.audioScript || !("speechSynthesis" in window)) {
    toast("A narração não está disponível neste navegador.");
    return;
  }
  if (speechSynthesis.speaking || speechSynthesis.paused) {
    speechSynthesis.cancel();
    button.textContent = "Ouvir roteiro";
    button.setAttribute("aria-pressed", "false");
    document.querySelector("#speech-status").textContent = "Narração pausada.";
    return;
  }
  const utterance = new SpeechSynthesisUtterance(lesson.audioScript);
  utterance.lang = "pt-BR";
  utterance.rate = speechRate;
  utterance.onend = () => {
    button.textContent = "Ouvir roteiro";
    button.setAttribute("aria-pressed", "false");
    document.querySelector("#speech-status").textContent = "Narração concluída.";
  };
  utterance.onerror = () => {
    button.textContent = "Ouvir roteiro";
    button.setAttribute("aria-pressed", "false");
    document.querySelector("#speech-status").textContent = "Não foi possível reproduzir a narração.";
  };
  speechSynthesis.speak(utterance);
  button.textContent = "Parar narração";
  button.setAttribute("aria-pressed", "true");
  document.querySelector("#speech-status").textContent = "Narração iniciada.";
}

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-action]")) handleAction(event);
  const stage = event.target.closest("#hotspot-editor-stage");
  if (stage && !event.target.closest("[data-hotspot-index]")) {
    try {
      addHotspotAt(stage, event.clientX, event.clientY);
    } catch (error) {
      setAdminFeedback(error.message);
    }
  }
  handleModalBackdrop(event);
});
document.addEventListener("input", (event) => {
  if (event.target.closest("#hotspot-fields")) updateHotspotFieldValues();
});
document.addEventListener("submit", (event) => {
  if (event.target.matches("#profile-form, #onboarding-form")) {
    event.preventDefault();
    saveProfileFromForm(event.target);
  }
  if (event.target.matches("#auth-form")) {
    event.preventDefault();
    const form = event.target;
    const values = new FormData(form);
    const action = form.dataset.authAction;
    const feedback = document.querySelector("#auth-feedback");
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    const task = action === "login"
      ? signIn(values.get("email"), values.get("password"))
      : action === "cadastro"
        ? signUp(values.get("email"), values.get("password"), values.get("name"))
        : action === "recuperar-senha"
          ? requestPasswordRecovery(values.get("email"))
          : updatePassword(values.get("password"));
    task.then(async () => {
      const nextPath = authReturnPath(values.get("next"));
      if (feedback) feedback.textContent = action === "cadastro"
        ? getAuthSession()?.access_token
          ? "Conta criada. Vamos começar sua aula."
          : "Cadastro recebido! Verifique seu e-mail e clique no link enviado para confirmar o cadastro. Se não encontrar a mensagem, confira também a pasta de spam ou lixo eletrônico."
        : action === "recuperar-senha"
          ? "Se a conta existir, você receberá instruções por e-mail."
          : "Operação concluída.";
      if (action === "login" || (action === "cadastro" && getAuthSession()?.access_token)) {
        await hydrateRemoteProgress();
        await hydrateRemoteEntitlements();
        await hydrateRemoteCatalog();
        navigate(nextPath || "/perfil");
      }
    }).catch((error) => {
      if (feedback) feedback.textContent = localizeAuthError(error.message);
    }).finally(() => { submit.disabled = false; });
  }
});
document.addEventListener("change", async (event) => {
  if (event.target.matches("#content-import-file")) {
    try {
      await importCourse(event.target.files[0]);
    } catch (error) {
      toast(error instanceof SyntaxError ? "O arquivo não contém JSON válido." : error.message);
    } finally {
      event.target.value = "";
    }
  }
  if (event.target.matches("#admin-module-select")) {
    const selected = findModule(event.target.value);
    const lessonSelect = document.querySelector("#admin-lesson-select");
    if (lessonSelect && selected) {
      lessonSelect.innerHTML = selected.lessons.map((lesson) => `<option value="${escapeHtml(lesson.id)}">${escapeHtml(lesson.title)}</option>`).join("");
      const lesson = selected.lessons[0];
      document.querySelector("#lesson-json").value = JSON.stringify(lesson ?? {}, null, 2);
      adminHotspotCardIndex = firstHotspotCardIndex(lesson);
      adminHotspotIndex = 0;
      refreshHotspotEditor();
    }
  }
  if (event.target.matches("#admin-lesson-select")) handleAdminAction("load-lesson-json");
  if (event.target.matches("#hotspot-card-select")) {
    adminHotspotCardIndex = Number(event.target.value);
    adminHotspotIndex = 0;
    refreshHotspotEditor();
  }
  if (event.target.closest("#hotspot-fields")) {
    updateHotspotFieldValues();
    const lesson = getAdminLessonDraft();
    const hotspot = lesson.cards?.[adminHotspotCardIndex]?.hotspots?.[adminHotspotIndex];
    const marker = document.querySelector(`.hotspot-editor-marker[data-hotspot-index="${adminHotspotIndex}"]`);
    if (marker && hotspot) {
      marker.style.left = `${Math.max(0, Math.min(100, Number(hotspot.x) || 0))}%`;
      marker.style.top = `${Math.max(0, Math.min(100, Number(hotspot.y) || 0))}%`;
    }
  }
  if (event.target.matches('[data-action="speech-rate"]')) {
    speechRate = Number(event.target.value);
    if (!Number.isFinite(speechRate)) speechRate = 1;
  }
});
document.addEventListener("keydown", (event) => {
  const stage = event.target.closest?.("#hotspot-editor-stage");
  if (stage && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    try {
      addHotspotAt(stage, stage.getBoundingClientRect().left + stage.clientWidth / 2, stage.getBoundingClientRect().top + stage.clientHeight / 2);
    } catch (error) {
      setAdminFeedback(error.message);
    }
    return;
  }
  if (!document.querySelector(".lesson-layout") || event.target.matches("input, textarea, select, button, a, summary")) return;
  if (event.key === "ArrowRight") changeCard(1);
  if (event.key === "ArrowLeft") changeCard(-1);
});
document.addEventListener("pointerdown", (event) => {
  const marker = event.target.closest(".hotspot-editor-marker");
  if (!marker) return;
  const stage = marker.closest("#hotspot-editor-stage");
  if (!stage) return;
  dragHotspot = { marker, stage, pointerId: event.pointerId, index: Number(marker.dataset.hotspotIndex), startX: event.clientX, startY: event.clientY, moved: false, x: 0, y: 0 };
  marker.setPointerCapture?.(event.pointerId);
  event.preventDefault();
});
document.addEventListener("pointermove", (event) => {
  if (!dragHotspot || dragHotspot.pointerId !== event.pointerId) return;
  const bounds = dragHotspot.stage.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  if (Math.abs(event.clientX - dragHotspot.startX) > 2 || Math.abs(event.clientY - dragHotspot.startY) > 2) dragHotspot.moved = true;
  if (!dragHotspot.moved) return;
  dragHotspot.x = Math.round(Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)) * 10) / 10;
  dragHotspot.y = Math.round(Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)) * 10) / 10;
  dragHotspot.marker.style.left = `${dragHotspot.x}%`;
  dragHotspot.marker.style.top = `${dragHotspot.y}%`;
});
document.addEventListener("pointerup", (event) => {
  if (!dragHotspot || dragHotspot.pointerId !== event.pointerId) return;
  try {
    if (!dragHotspot.moved) return;
    const lesson = getAdminLessonDraft();
    const hotspot = lesson.cards?.[adminHotspotCardIndex]?.hotspots?.[dragHotspot.index];
    if (hotspot) {
      hotspot.x = dragHotspot.x;
      hotspot.y = dragHotspot.y;
      adminHotspotIndex = dragHotspot.index;
      saveHotspotDraft(lesson);
    }
  } catch (error) {
    setAdminFeedback(error.message);
  } finally {
    dragHotspot = null;
  }
});
let touchStart = null;
main.addEventListener("touchstart", (event) => {
  const touch = event.changedTouches[0];
  touchStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });
main.addEventListener("touchend", (event) => {
  if (!touchStart || !document.querySelector(".lesson-layout")) return;
  const touch = event.changedTouches[0];
  const horizontal = touch.clientX - touchStart.x;
  const vertical = touch.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(horizontal) > 60 && Math.abs(horizontal) > Math.abs(vertical) * 1.4) changeCard(horizontal < 0 ? 1 : -1);
}, { passive: true });
document.querySelector("#mobile-menu-toggle")?.addEventListener("click", (event) => {
  const nav = document.querySelector("#primary-nav");
  const expanded = event.currentTarget.getAttribute("aria-expanded") === "true";
  event.currentTarget.setAttribute("aria-expanded", String(!expanded));
  event.currentTarget.setAttribute("aria-label", expanded ? "Abrir navegação" : "Fechar navegação");
  nav.classList.toggle("is-open", !expanded);
});
document.querySelector("#theme-toggle")?.addEventListener("click", () => {
  const current = preferences.get("theme", "system");
  const next = current === "dark" ? "light" : current === "light" ? "system" : "dark";
  preferences.set("theme", next);
  document.documentElement.dataset.theme = next;
  toast(`Tema ${next === "system" ? "do sistema" : next === "dark" ? "escuro" : "claro"} ativado.`);
});
document.querySelector("#sw-update-button")?.addEventListener("click", () => {
  applyServiceWorkerUpdate(appState.serviceWorkerRegistration);
});
let isRefreshing = false;
navigator.serviceWorker?.addEventListener("controllerchange", () => {
  if (isRefreshing) return;
  isRefreshing = true;
  window.location.reload();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();
document.documentElement.dataset.theme = preferences.get("theme", "system");
window.addEventListener("hashchange", () => {
  if (window.location.hash === "#main-content") {
    main.focus();
    return;
  }
  renderRoute();
});
window.addEventListener("online", () => {
  updateConnectionBanner();
  if (pendingProgressSync) queueProgressSync(pendingProgressSync);
});
window.addEventListener("offline", updateConnectionBanner);
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  appState.installPrompt = event;
  const button = document.querySelector("#install-pwa-button");
  if (button) button.hidden = false;
});
document.querySelector("#install-pwa-button")?.addEventListener("click", async () => {
  if (!appState.installPrompt) return;
  appState.installPrompt.prompt();
  await appState.installPrompt.userChoice;
  appState.installPrompt = null;
  document.querySelector("#install-pwa-button").hidden = true;
});
updateConnectionBanner();
storage.get("course-content").then((saved) => {
  if (saved) {
    const problems = validateCourse(saved);
    if (problems.length) throw new Error(problems.join(" "));
    setCourseModules(saved);
  }
}).catch((error) => console.warn("O conteúdo local salvo não pôde ser carregado; usando a versão incluída.", error)).then(async () => {
  const callback = await completeAuthCallback();
  if (callback?.error) toast(callback.error);
  await hydrateRemoteProgress();
  await Promise.all([hydrateRemoteCatalog(), hydrateRemoteEntitlements()]);
}).catch((error) => console.warn("O progresso local continua disponível.", error)).finally(renderRoute);
registerOfflineSupport((registration) => {
  appState.serviceWorkerRegistration = registration;
  const updateButton = document.querySelector("#sw-update-button");
  if (updateButton) updateButton.hidden = false;
  toast("Uma nova versão do curso está disponível. Atualize quando terminar esta etapa.");
});
