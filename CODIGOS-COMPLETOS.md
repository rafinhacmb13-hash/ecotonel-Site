# CÓDIGOS COMPLETOS - ECOTONEL QA FINAL


## index.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>EcoTonel | Retirada de micro entulho em Balneário Camboriú</title>
<meta content="EcoTonel: retirada de micro entulho em tonéis de 200L para pequenas reformas, apartamentos, condomínios e lojas." name="description"/>
<meta content="EcoTonel | Retirada de micro entulho em Balneário Camboriú" property="og:title"/>
<meta content="EcoTonel: retirada de micro entulho em tonéis de 200L para pequenas reformas, apartamentos, condomínios e lojas." property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main>
<section class="hero">
<div class="container hero-grid">
<div class="hero-copy">
<span class="eyebrow">EcoTonel • Micro entulho</span>
<h1>Retirada de micro entulho em<span>tonéis de 200L</span></h1>
<p class="lead">Mais prático que caçamba para pequenos volumes. Ideal para reformas rápidas, apartamentos, condomínios, lojas e limpezas de obra.</p>
<div class="hero-actions">
<a class="btn btn-primary" href="agenda.html">Reservar minha data</a>
<a class="btn btn-secondary" href="calculadora.html">Calcular valor estimado</a>
</div>
<ul class="hero-list">
<li>Não ocupa o espaço de uma caçamba tradicional.</li>
<li>Ajuda a manter a obra limpa, organizada e discreta.</li>
<li>Atendimento regional com confirmação pelo WhatsApp.</li>
</ul>
</div>
<div class="hero-card glass-card">
<img alt="Logo principal EcoTonel" class="hero-logo" src="assets/brand/marca-principal.png"/>
<div class="mini-grid">
<div><strong>200L</strong><span>por tonel</span></div>
<div><strong>R$ 80</strong><span>a partir de</span></div>
<div><strong>1 dia</strong><span>antecedência</span></div>
</div>
</div>
</div>
</section>
<section class="section">
<div class="container section-head">
<span class="section-tag">Solução prática</span>
<h2>Nem toda obra precisa de caçamba. Algumas precisam de inteligência.</h2>
<p>O EcoTonel foi criado para pequenas quantidades de entulho, quando uma caçamba comum fica cara, grande demais ou difícil de posicionar.</p>
</div>
<div class="container cards-3">
<article class="card"><span class="card-icon">1</span><h3>Você agenda</h3><p>Escolha a data, informe a quantidade de tonéis e envie os detalhes do material.</p></article>
<article class="card"><span class="card-icon">2</span><h3>Nós confirmamos</h3><p>A equipe valida região, material, acesso ao local e disponibilidade operacional.</p></article>
<article class="card"><span class="card-icon">3</span><h3>Retirada organizada</h3><p>O micro entulho é retirado com mais controle, menos ocupação e descarte responsável.</p></article>
</div>
</section>
<section class="section alt">
<div class="container split">
<div>
<span class="section-tag">Para cliente final</span>
<h2>Indicado para pequenas reformas, limpezas e obras rápidas</h2>
<p>Atendemos situações em que o volume é pequeno, mas precisa sair do local de forma organizada.</p>
<div class="check-list two-cols">
<span>Apartamentos</span><span>Condomínios</span><span>Casas</span><span>Lojas</span><span>Pedreiros</span><span>Autônomos</span>
</div>
</div>
<div class="notice-card">
<h3>Não sabe se pode descartar?</h3>
<p>Envie uma foto do material pelo WhatsApp antes de reservar. Assim evitamos cobrança indevida, recusa na coleta ou mistura de materiais proibidos.</p>
<a class="btn btn-primary js-whatsapp-link" href="#">Enviar foto no WhatsApp</a>
</div>
</div>
</section>
<section class="section">
<div class="container section-head">
<span class="section-tag">Valores base</span>
<h2>Pacotes comerciais</h2>
<p>Valores estimados. A confirmação final depende do tipo de material, região, urgência e acesso ao local.</p>
</div>
<div class="container price-grid" id="homePackages"></div>
</section>
<section class="section alt">
<div class="container compare-grid">
<div class="compare-card good"><h3>EcoTonel</h3><ul><li>Ideal para pequenos volumes.</li><li>Menor ocupação de espaço.</li><li>Agendamento mais flexível.</li><li>Mais discreto para apartamentos e lojas.</li></ul></div>
<div class="compare-card"><h3>Caçamba tradicional</h3><ul><li>Melhor para grandes volumes.</li><li>Pode ocupar vaga ou via pública.</li><li>Custo maior quando o volume é baixo.</li><li>Pode exigir regras adicionais do condomínio ou cidade.</li></ul></div>
</div>
</section>
<section class="cta-section">
<div class="container cta-box">
<h2>Quer organizar sua obra sem contratar uma caçamba inteira?</h2>
<p>Faça uma estimativa rápida ou reserve uma data para validação pelo WhatsApp.</p>
<div class="hero-actions center"><a class="btn btn-primary" href="agenda.html">Reservar data</a><a class="btn btn-secondary" href="calculadora.html">Calcular agora</a></div>
</div>
</section>
</main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## como-funciona.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Como funciona | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Como funciona | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main">
<section class="page-hero"><div class="container"><span class="eyebrow">Processo simples</span><h1>Como funciona o EcoTonel</h1><p>Do pedido à retirada, tudo foi pensado para pequenas reformas e descarte organizado.</p></div></section>
<section class="section"><div class="container timeline">
<article><span>01</span><h3>Envie as informações</h3><p>Informe data, endereço, quantidade de tonéis, tipo de material e detalhes do acesso.</p></article>
<article><span>02</span><h3>Validação pelo WhatsApp</h3><p>A reserva é recebida, mas só fica confirmada após análise do material, disponibilidade e região.</p></article>
<article><span>03</span><h3>Organização do local</h3><p>Você separa apenas os materiais permitidos. Materiais proibidos podem gerar recusa ou taxa adicional.</p></article>
<article><span>04</span><h3>Retirada e descarte</h3><p>A equipe realiza a retirada conforme combinado e direciona o resíduo para descarte adequado.</p></article>
</div></section>
<section class="section alt"><div class="container split"><div><h2>O que está incluso</h2><div class="check-list"><span>Tonel de 200L</span><span>Retirada agendada</span><span>Orientação sobre material</span><span>Confirmação por WhatsApp</span></div></div><div class="notice-card"><h3>Atenção</h3><p>Valores do site são estimativas. Escada, distância, urgência, material pesado e região afastada podem alterar o preço final.</p></div></div></section>
</main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## materiais.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Materiais aceitos e recusados | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Materiais aceitos e recusados | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main">
<section class="page-hero"><div class="container"><span class="eyebrow">Materiais</span><h1>O que pode e o que não pode ir no tonel</h1><p>Separar corretamente evita recusa, taxa extra e problemas no descarte.</p></div></section>
<section class="section"><div class="container material-grid">
<div class="material-card ok"><h2>Materiais aceitos</h2><ul><li>Tijolo, argamassa e concreto quebrado.</li><li>Telha, cerâmica e piso/revestimento.</li><li>Solo limpo, areia e terra ensacada em pequena quantidade.</li><li>Gesso em pequena escala, quando informado antes.</li><li>Madeira limpa, plástico, vidro e metais sem contaminação.</li><li>Resíduos comuns de pequenas reformas.</li></ul></div>
<div class="material-card no"><h2>Materiais recusados</h2><ul><li>Tintas, solventes, óleos e produtos químicos.</li><li>Materiais contaminados ou industriais.</li><li>Resíduos de saúde.</li><li>Amianto, baterias, lâmpadas e embalagens contaminadas.</li><li>Cargas com odor forte, vazamento ou suspeita de risco.</li><li>Orgânicos, lixo doméstico misturado e materiais não declarados.</li></ul></div>
</div></section>
<section class="section alt"><div class="container split"><div><h2>Regra principal</h2><p>O EcoTonel trabalha com resíduos de construção civil não perigosos e pequenos volumes. Em caso de dúvida, envie foto antes de fechar.</p></div><div class="notice-card"><h3>Evite cobrança extra</h3><p>Material indevido pode gerar taxa, cancelamento ou recusa da retirada.</p><a class="btn btn-primary js-whatsapp-link" href="#">Enviar foto para análise</a></div></div></section>
</main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## calculadora.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Calculadora de micro entulho | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Calculadora de micro entulho | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main">
<section class="page-hero"><div class="container"><span class="eyebrow">Estimativa rápida</span><h1>Calculadora de micro entulho</h1><p>Simule quantidade de tonéis, valor aproximado e economia versus caçamba.</p></div></section>
<section class="section"><div class="container form-result-grid">
<form class="panel form" id="calculatorForm">
<div class="form-row"><label>Tipo de obra<select id="calcWorkType"><option value="pequena_reforma">Pequena reforma</option><option value="banheiro_cozinha">Banheiro ou cozinha</option><option value="obra_comercial">Loja ou obra comercial</option><option value="limpeza_final">Limpeza final</option></select></label><label>Volume estimado<select id="calcVolume"><option value="baixa">Baixo</option><option selected="" value="media">Médio</option><option value="alta">Alto</option></select></label></div>
<div class="form-row"><label>Tipo principal de material<select id="calcWasteType"></select></label><label>Região<select id="calcRegion"><option value="urbana">Região urbana</option><option value="metropolitana">Região metropolitana</option><option value="rural">Área afastada/sob consulta</option></select></label></div>
<div class="form-row"><label>Atendimento<select id="calcUrgency"><option value="programado">Programado</option><option value="emergencia">Emergência</option></select></label><label>Dias extras<input id="calcExtraDays" min="0" type="number" value="0"/></label></div>
<label>Observações<textarea id="calcNotes" placeholder="Ex.: apartamento, 3º andar, elevador, piso e argamassa..." rows="4"></textarea></label>
<button class="btn btn-primary btn-full" type="submit">Calcular estimativa</button>
</form>
<div class="panel result" id="calculatorResult"><h2>Resultado</h2><p class="muted">Preencha os dados e clique em calcular.</p></div>
</div></section>
</main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## agenda.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Agenda e reserva | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Agenda e reserva | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main">
<section class="page-hero"><div class="container"><span class="eyebrow">Agenda online</span><h1>Reserve sua data</h1><p>Escolha uma data disponível e envie os dados para confirmação pelo WhatsApp.</p></div></section>
<section class="section"><div class="container agenda-grid">
<div class="panel calendar-panel">
<div class="calendar-head"><button class="btn btn-ghost btn-sm" id="prevMonth">Anterior</button><h2 id="calendarTitle">Calendário</h2><button class="btn btn-ghost btn-sm" id="nextMonth">Próximo</button></div>
<div class="calendar-legend"><span class="dot free"></span>Livre<span class="dot partial"></span>Parcial<span class="dot full"></span>Lotado</div>
<div class="calendar-grid" id="calendarGrid"></div>
<p class="muted small" id="calendarInfo">Carregando disponibilidade...</p>
</div>
<form class="panel form" id="reserveForm">
<h2>Dados da reserva</h2>
<input id="reservationDate" name="reservationDate" type="hidden"/>
<div class="selected-date" id="selectedDateLabel">Selecione uma data no calendário</div>
<div class="form-row"><label>Nome do cliente*<input id="customerName" name="customerName" autocomplete="name" required=""/></label><label>WhatsApp*<input id="customerWhatsapp" name="whatsapp" autocomplete="tel" placeholder="(47) 99999-9999" required=""/></label></div>
<div class="form-row"><label>E-mail<input id="customerEmail" name="email" autocomplete="email" type="email"/></label><label>CEP<input id="customerCep" name="cep" autocomplete="postal-code"/></label></div>
<div class="form-row"><label>Endereço*<input id="customerAddress" name="address" autocomplete="street-address" required=""/></label><label>Número*<input id="customerNumber" name="number" required=""/></label></div>
<div class="form-row"><label>Complemento<input id="customerComplement" name="complement" placeholder="Apto, bloco, sala"/></label><label>Bairro*<input id="customerDistrict" name="district" required=""/></label></div>
<div class="form-row"><label>Cidade<input id="customerCity" name="city" value="Balneário Camboriú/SC"/></label><label>Ponto de referência<input id="referencePoint" name="referencePoint"/></label></div>
<div class="form-row"><label>Andar / acesso<select id="floorInfo" name="floorInfo"><option value="terreo">Térreo</option><option value="elevador">Prédio com elevador</option><option value="escada">Escada</option><option value="rua">Acesso direto pela rua</option></select></label><label>Tem elevador?<select id="hasElevator" name="hasElevator"><option value="nao_informado">Não informado</option><option value="sim">Sim</option><option value="nao">Não</option></select></label></div>
<div class="form-row"><label>Quantidade de tonéis*<input id="barrelsQty" name="barrelsQty" max="20" min="1" required="" type="number" value="1"/></label><label>Tipo de atendimento<select id="serviceType" name="serviceType"><option value="programado">Programado</option><option value="emergencia">Emergência</option></select></label></div>
<div class="form-row"><label>Dias extras<input id="extraDays" name="extraDays" min="0" type="number" value="0"/></label><label>Precisa de carrinho?<select id="cartNeeded" name="cartNeeded"><option value="nao">Não</option><option value="sim">Sim</option></select></label></div>
<label>Tipo principal de material<select id="reserveWasteType" name="wasteType"></select></label>
<label>Descrição do material<textarea id="materialDescription" name="materialDescription" placeholder="Ex.: piso, argamassa, restos de tijolo..." rows="3"></textarea></label>
<label>Observações<textarea id="reserveNotes" name="notes" placeholder="Horário preferencial, regras do condomínio, acesso ao local..." rows="3"></textarea></label>
<button class="btn btn-primary btn-full" type="submit">Enviar reserva para confirmação</button>
<div class="form-alert" id="reserveAlert"></div>
<p class="muted small">A reserva fica sujeita à confirmação pelo WhatsApp após validação de material, endereço e disponibilidade.</p>
</form>
</div></section>
</main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## areas.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Áreas atendidas | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Áreas atendidas | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main"><section class="page-hero"><div class="container"><span class="eyebrow">Atendimento regional</span><h1>Áreas atendidas</h1><p>Base inicial em Balneário Camboriú/SC, com atendimento regional sob disponibilidade.</p></div></section>
<section class="section"><div class="container cards-3"><article class="card"><h3>Atendimento principal</h3><p>Balneário Camboriú/SC e bairros próximos.</p></article><article class="card"><h3>Região metropolitana</h3><p>Camboriú, Itajaí, Itapema e regiões próximas mediante taxa de deslocamento.</p></article><article class="card"><h3>Outras regiões</h3><p>Atendimento sob consulta, conforme agenda, distância, acesso e quantidade de tonéis.</p></article></div></section>
<section class="section alt"><div class="container split"><div><h2>O que pode alterar o valor?</h2><div class="check-list"><span>Distância</span><span>Urgência</span><span>Material pesado</span><span>Escada ou acesso difícil</span><span>Quantidade de tonéis</span><span>Tempo de permanência</span></div></div><div class="notice-card"><h3>Confirme antes</h3><p>Envie endereço e foto do material pelo WhatsApp para receber uma validação mais precisa.</p><a class="btn btn-primary js-whatsapp-link" href="#">Confirmar minha região</a></div></div></section></main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## faq.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Perguntas frequentes | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Perguntas frequentes | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main"><section class="page-hero"><div class="container"><span class="eyebrow">Dúvidas frequentes</span><h1>FAQ EcoTonel</h1><p>Informações importantes antes de reservar.</p></div></section>
<section class="section"><div class="container faq-list">
<details open=""><summary>O EcoTonel substitui uma caçamba?</summary><p>Ele substitui em pequenos volumes. Para grandes obras, a caçamba tradicional pode continuar sendo mais indicada.</p></details>
<details><summary>Qual é o tamanho do tonel?</summary><p>Cada tonel tem referência de 200 litros, ideal para micro entulho e resíduos de pequenas reformas.</p></details>
<details><summary>A reserva pelo site já está confirmada?</summary><p>Não. A reserva enviada pelo site é uma solicitação e precisa ser confirmada pelo WhatsApp após validação de material, endereço e agenda.</p></details>
<details><summary>Posso descartar tinta, óleo ou produto químico?</summary><p>Não. Materiais perigosos, contaminados ou químicos não são aceitos.</p></details>
<details><summary>Tem taxa de emergência?</summary><p>Sim. Atendimentos emergenciais ou com pouca antecedência podem ter taxa adicional.</p></details>
<details><summary>O que acontece se o material for diferente do informado?</summary><p>Pode haver taxa extra, recusa de retirada ou necessidade de novo orçamento.</p></details>
<details><summary>Vocês atendem condomínio?</summary><p>Sim, desde que o acesso, regras internas e local de posicionamento sejam informados antes.</p></details>
</div></section></main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## politica.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Política de Privacidade | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Política de Privacidade | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main"><section class="page-hero"><div class="container"><span class="eyebrow">LGPD</span><h1>Política de Privacidade</h1><p>Como tratamos os dados enviados pelo site.</p></div></section><section class="section"><div class="container legal"><h2>Dados coletados</h2><p>Coletamos dados necessários para atendimento: nome, WhatsApp, e-mail, endereço, bairro, cidade, informações de acesso ao local, tipo de material e observações da reserva.</p><h2>Finalidade</h2><p>Os dados são usados para orçamento, confirmação de disponibilidade, execução do serviço, comunicação comercial e controle operacional.</p><h2>Compartilhamento</h2><p>Os dados não são vendidos. Podem ser usados internamente pela equipe e, quando necessário, por prestadores envolvidos na operação de retirada e descarte.</p><h2>Segurança</h2><p>O acesso administrativo deve ser protegido por senha e o banco de dados deve ficar em ambiente seguro. Recomenda-se manter backups e usar HTTPS.</p><h2>Solicitação de exclusão</h2><p>O cliente pode solicitar correção ou exclusão de dados pelo WhatsApp ou e-mail oficial da empresa.</p></div></section></main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## termos.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Termos de uso | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Termos de uso | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main"><section class="page-hero"><div class="container"><span class="eyebrow">Regras comerciais</span><h1>Termos de uso e condições de atendimento</h1><p>Condições básicas para utilização do serviço EcoTonel.</p></div></section><section class="section"><div class="container legal"><h2>1. Solicitação e confirmação</h2><p>A solicitação feita pelo site não garante execução automática. A reserva só é considerada confirmada após contato e validação pelo WhatsApp.</p><h2>2. Valores</h2><p>Valores exibidos no site são estimativas e podem variar conforme tipo de material, quantidade, região, urgência, acesso, escadas, distância e tempo adicional.</p><h2>3. Materiais proibidos</h2><p>Materiais químicos, contaminados, perigosos, industriais, de saúde, tintas, solventes, óleo, amianto, baterias e lâmpadas não são aceitos.</p><h2>4. Responsabilidade do cliente</h2><p>O cliente deve informar corretamente o material e garantir acesso seguro ao local. Informação incorreta pode gerar taxa adicional ou recusa.</p><h2>5. Cancelamento</h2><p>Cancelamentos devem ser comunicados com antecedência. Atendimentos emergenciais ou deslocamentos já iniciados podem ter cobrança operacional.</p></div></section></main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
  <script src="script.js"></script>
</body>
</html>

```


## admin.html

```html
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<meta content="#101510" name="theme-color"/>
<meta content="noindex,nofollow" name="robots"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="assets/brand/icon.svg" rel="icon" type="image/svg+xml">
<link href="styles.css" rel="stylesheet">
<title>Admin | EcoTonel</title>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" name="description"/>
<meta content="Admin | EcoTonel" property="og:title"/>
<meta content="EcoTonel - retirada de micro entulho em tonéis de 200L" property="og:description"/>
<meta content="assets/brand/marca-principal.png" property="og:image"/>
</head>
<body>
<header class="topbar">
<div class="container nav">
<a aria-label="EcoTonel - Página inicial" class="brand" href="index.html">
<img alt="EcoTonel - Remoção ágil, descarte consciente" class="brand-logo" src="assets/brand/logo-ecotonel.svg"/>
</a>
<button aria-expanded="false" aria-label="Abrir menu" class="menu-toggle" id="menuToggle"><span></span><span></span><span></span></button>
<nav class="menu" id="siteMenu">
<a href="index.html">Início</a>
<a href="como-funciona.html">Como funciona</a>
<a href="materiais.html">Materiais</a>
<a href="calculadora.html">Calculadora</a>
<a href="agenda.html">Agenda</a>
<a href="areas.html">Áreas atendidas</a>
<a href="faq.html">FAQ</a>
<a class="btn btn-primary btn-sm" href="agenda.html">Reservar data</a>
</nav>
</div>
</header>
<main class="page-main admin-page">
<section class="page-hero"><div class="container"><span class="eyebrow">Painel interno</span><h1>Admin EcoTonel</h1><p>Gerencie configurações, pacotes, materiais e reservas.</p></div></section>
<section class="section"><div class="container">
<div class="panel login-panel" id="loginPanel"><h2>Acesso restrito</h2><p class="muted">Digite a senha administrativa.</p><form id="adminLoginForm"><label>Senha<input id="adminPassword" name="adminPassword" autocomplete="current-password" required="" type="password"/></label><button class="btn btn-primary btn-full" type="submit">Entrar</button><div class="form-alert" id="loginAlert"></div></form></div>
<div class="admin-dashboard hidden" id="adminDashboard">
<div class="admin-top"><h2>Configurações do site</h2><button class="btn btn-ghost btn-sm" id="logoutBtn">Sair</button></div>
<div class="admin-tabs"><button class="active" data-tab="settings">Configurações</button><button data-tab="packages">Pacotes</button><button data-tab="waste">Materiais</button><button data-tab="reservations">Reservas</button><button data-tab="routes">Rotas e combustível</button></div>
<section class="admin-tab active" id="tab-settings"><form class="panel form" id="settingsForm"><div class="form-row"><label>Nome da empresa<input id="setBusinessName"/></label><label>WhatsApp<input id="setWhatsapp"/></label></div><div class="form-row"><label>E-mail<input id="setEmail"/></label><label>Cidade base<input id="setCity"/></label></div><div class="form-row"><label>Capacidade diária<input id="setDailyCapacity" min="1" type="number"/></label><label>Antecedência mínima<input id="setMinAdvance" min="0" type="number"/></label></div><div class="form-row"><label>Antecedência máxima<input id="setMaxAdvance" min="1" type="number"/></label><label>Preço referência caçamba<input id="setDumpster" min="0" type="number"/></label></div><div class="form-row"><label>Taxa emergência<input id="setEmergencyFee" min="0" type="number"/></label><label>Diária extra<input id="setExtraDayFee" min="0" type="number"/></label></div><label>Áreas atendidas<textarea id="setServiceAreas" rows="3"></textarea></label><label>Nova senha administrativa<input id="setNewPassword" placeholder="Preencha somente se quiser alterar" type="password"/></label><button class="btn btn-primary" type="submit">Salvar configurações</button><div class="form-alert" id="settingsAlert"></div></form></section>
<section class="admin-tab" id="tab-packages"><div class="panel"><div class="admin-top"><h3>Pacotes</h3><button class="btn btn-secondary btn-sm" id="addPackageBtn">Adicionar pacote</button></div><div id="packagesEditor"></div><button class="btn btn-primary" id="savePackagesBtn">Salvar pacotes</button><div class="form-alert" id="packagesAlert"></div></div></section>
<section class="admin-tab" id="tab-waste"><div class="panel"><div class="admin-top"><h3>Tipos de materiais para calculadora</h3><button class="btn btn-secondary btn-sm" id="addWasteBtn">Adicionar material</button></div><div id="wasteEditor"></div><button class="btn btn-primary" id="saveWasteBtn">Salvar materiais</button><div class="form-alert" id="wasteAlert"></div></div></section>
<section class="admin-tab" id="tab-reservations"><div class="panel"><div class="admin-top"><h3>Reservas recentes</h3><button class="btn btn-secondary btn-sm" id="refreshReservationsBtn">Atualizar</button></div><div class="table-wrap"><table><thead><tr><th>Data</th><th>Cliente</th><th>WhatsApp</th><th>Endereço</th><th>Qtd</th><th>Status</th><th>Ação</th></tr></thead><tbody id="reservationsTable"></tbody></table></div><div class="form-alert" id="reservationsAlert"></div></div></section>
<section class="admin-tab" id="tab-routes">
  <div class="panel route-admin-panel">
    <div class="admin-top route-admin-header">
      <div>
        <h3>Rotas e combustível</h3>
        <p class="muted">Calcule deslocamento, gasolina, custo operacional e taxa sugerida por bairro/localidade. As informações ficam salvas no Google Sheets via Apps Script.</p>
      </div>
      <div class="route-inline-actions">
        <button class="btn btn-ghost btn-sm" id="refreshRoutesBtn" type="button">Atualizar</button>
        <button class="btn btn-secondary btn-sm" id="exportRoutesBtn" type="button">Exportar CSV</button>
      </div>
    </div>
    <div class="route-admin-grid">
      <article class="route-card route-card-highlight">
        <div class="section-title-row small">
          <div>
            <span class="eyebrow">Simulador rápido</span>
            <h4>Calcule a viagem por bairro</h4>
          </div>
          <span class="pill" id="routeSelectedCityPill">Destino</span>
        </div>
        <div class="form-row">
          <label>Cidade<select id="routeCitySelect"></select></label>
          <label>Bairro / localidade<select id="routeNeighborhoodSelect"></select></label>
        </div>
        <div class="form-row">
          <label>Tipo de viagem<select id="routeTripMode"><option value="round">Ida e volta</option><option value="oneway">Somente ida</option></select></label>
          <label>Quantidade de viagens<input id="routeTripQty" min="1" step="1" type="number"></label>
        </div>
        <div class="route-result-grid">
          <div><span>KM total</span><strong id="routeResultKm">0 km</strong></div>
          <div><span>Gasolina</span><strong id="routeResultLiters">0 L</strong></div>
          <div><span>Custo combustível</span><strong id="routeResultFuel">R$ 0,00</strong></div>
          <div><span>Taxa sugerida</span><strong id="routeResultFee">R$ 0,00</strong></div>
        </div>
        <div class="route-actions">
          <a class="btn btn-primary btn-sm" id="routeMapLink" href="#" rel="noopener" target="_blank">Abrir rota no mapa</a>
          <button class="btn btn-ghost btn-sm" id="copyRouteSummaryBtn" type="button">Copiar resumo</button>
        </div>
        <p class="helper-text" id="routeFeedback">As distâncias são uma base operacional inicial e podem ser ajustadas na tabela.</p>
      </article>
      <aside class="route-card">
        <div class="section-title-row small">
          <div>
            <span class="eyebrow">Parâmetros</span>
            <h4>Configuração do cálculo</h4>
          </div>
        </div>
        <form id="routeSettingsForm" class="route-settings-form">
          <label>Ponto de partida<input id="routeOriginInput" type="text"></label>
          <div class="form-row">
            <label>Consumo médio km/L<input id="routeConsumptionInput" min="1" step="0.1" type="number"></label>
            <label>Preço gasolina R$/L<input id="routeFuelPriceInput" min="0" step="0.01" type="number"></label>
          </div>
          <div class="form-row">
            <label>Folga operacional %<input id="routeMarginInput" min="0" step="1" type="number"></label>
            <label>Taxa mínima R$<input id="routeMinFeeInput" min="0" step="1" type="number"></label>
          </div>
          <button class="btn btn-primary btn-full" type="submit">Salvar parâmetros</button>
          <div class="form-alert" id="routeSettingsAlert"></div>
        </form>
      </aside>
    </div>
    <div class="route-stats-grid" id="routeStatsGrid"></div>
    <div class="route-panel-split">
      <section class="route-card">
        <div class="section-title-row small">
          <div>
            <span class="eyebrow">Mapa de atendimento</span>
            <h4>Bairros cadastrados</h4>
          </div>
          <div class="route-toolbar">
            <input id="routeSearchInput" class="search-input" placeholder="Buscar bairro ou cidade..." type="search">
            <select id="routeSortSelect" class="small-select"><option value="city">Ordenar por cidade</option><option value="distanceAsc">Menor distância</option><option value="distanceDesc">Maior distância</option><option value="costDesc">Maior custo</option></select>
          </div>
        </div>
        <div class="route-legend"><span><i class="dot zone-close"></i>Próximo</span><span><i class="dot zone-mid"></i>Médio</span><span><i class="dot zone-far"></i>Distante</span></div>
        <div class="table-wrap route-table-wrap"><table><thead><tr><th>Cidade</th><th>Bairro</th><th>Zona</th><th>KM ida</th><th>KM total</th><th>Litros</th><th>Custo</th><th>Taxa</th><th>Observação</th><th>Ação</th></tr></thead><tbody id="routesFuelTable"></tbody></table></div>
        <div class="route-save-row"><button class="btn btn-primary" id="saveRoutesBtn" type="button">Salvar alterações de rotas</button><div class="form-alert" id="routesAlert"></div></div>
      </section>
      <aside class="route-card">
        <div class="section-title-row small"><div><span class="eyebrow">Base editável</span><h4>Adicionar bairro</h4></div></div>
        <form id="addRouteForm" class="route-settings-form">
          <label>Cidade<input id="routeNewCityInput" list="routeCityOptions" placeholder="Ex.: Itajaí" type="text"><datalist id="routeCityOptions"></datalist></label>
          <label>Bairro / destino<input id="routeNewNameInput" placeholder="Ex.: Bairro novo" type="text"></label>
          <label>KM somente ida<input id="routeNewDistanceInput" min="0" step="0.1" type="number"></label>
          <label>Observação<input id="routeNewNoteInput" placeholder="Ex.: rota pela BR-101" type="text"></label>
          <button class="btn btn-secondary btn-full" type="submit">Adicionar / atualizar</button>
        </form>
        <div class="route-insights" id="routeInsightsList"></div>
      </aside>
    </div>
  </div>
</section>
</div>
</div></section>
</main>
<footer class="footer">
<div class="container footer-grid">
<div>
<img alt="EcoTonel" class="footer-logo" src="assets/brand/logo-ecotonel.svg"/>
<p class="muted">Retirada de micro entulho em tonéis de 200L para pequenas obras, reformas e limpezas rápidas.</p>
<div class="footer-actions">
<a class="btn btn-primary btn-sm js-whatsapp-link" href="#">Chamar no WhatsApp</a>
<a class="btn btn-ghost btn-sm" href="agenda.html">Reservar data</a>
</div>
</div>
<div>
<h3>Atendimento</h3>
<p><strong>Cidade base:</strong> <span data-setting="city">Balneário Camboriú/SC</span></p>
<p><strong>WhatsApp:</strong> <span data-setting="whatsappFormatted">(47) 9724-1551</span></p>
<p><strong>E-mail:</strong> <span data-setting="email">contato@ecotonel.com.br</span></p>
</div>
<div>
<h3>Links úteis</h3>
<a href="materiais.html">Materiais aceitos</a>
<a href="calculadora.html">Calcular estimativa</a>
<a href="politica.html">Política de privacidade</a>
<a href="termos.html">Termos de uso</a>
</div>
</div>
<div class="container footer-bottom">
<span>©<span id="year"></span>EcoTonel. Todos os direitos reservados.</span>
<span>Remoção ágil, descarte consciente.</span>
</div>
</footer>
<a aria-label="Chamar EcoTonel no WhatsApp" class="floating-whats js-whatsapp-link" href="#">WhatsApp</a>
<script src="app-config.js"></script>
<script src="script.js"></script>
<script src="admin.js"></script>
</body>
</html>

```


## styles.css

```css

:root{
  --bg:#101510;
  --bg2:#182018;
  --surface:#171c17;
  --surface2:#202820;
  --text:#f3fff2;
  --muted:#b9c9b6;
  --line:rgba(255,255,255,.12);
  --green:#55ff31;
  --green2:#c7ffc9;
  --lime:#84e07f;
  --dark:#202020;
  --yellow:#dfff48;
  --danger:#ff6b5f;
  --warning:#ffd166;
  --radius:26px;
  --radius-sm:16px;
  --shadow:0 24px 70px rgba(0,0,0,.30);
  --container:min(1180px, calc(100% - 32px));
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;background:radial-gradient(circle at top left,rgba(85,255,49,.16),transparent 28%),radial-gradient(circle at bottom right,rgba(199,255,201,.10),transparent 34%),linear-gradient(180deg,#101510 0%,#151b15 48%,#0f130f 100%);color:var(--text);overflow-x:hidden}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}button,input,select,textarea{font:inherit}button{cursor:pointer}.container{width:var(--container);margin-inline:auto}.hidden{display:none!important}.muted{color:var(--muted)}.small{font-size:.9rem}.center{justify-content:center}.topbar{position:sticky;top:0;z-index:50;background:rgba(16,21,16,.84);backdrop-filter:blur(18px);border-bottom:1px solid var(--line)}.nav{min-height:82px;display:flex;align-items:center;justify-content:space-between;gap:18px}.brand{display:flex;align-items:center;min-width:0}.brand-logo{width:clamp(168px,20vw,268px);height:58px;object-fit:contain;object-position:left center;border-radius:0;background:transparent;box-shadow:none}.menu{display:flex;align-items:center;gap:16px}.menu a:not(.btn){color:var(--muted);font-size:.94rem;font-weight:800}.menu a:hover,.menu a.active{color:var(--green2)}.menu-toggle{display:none;width:46px;height:46px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.04)}.menu-toggle span{display:block;width:22px;height:2px;background:#fff;margin:5px auto;border-radius:999px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 22px;border-radius:16px;border:1px solid transparent;font-weight:900;letter-spacing:-.01em;transition:.2s ease}.btn:hover{transform:translateY(-1px)}.btn-primary{background:linear-gradient(90deg,var(--green),var(--green2));color:#101510;box-shadow:0 14px 32px rgba(85,255,49,.20)}.btn-secondary{background:#efffeb;color:#101510}.btn-ghost{border-color:var(--line);background:rgba(255,255,255,.04);color:var(--text)}.btn-sm{min-height:42px;padding:0 14px;font-size:.9rem}.btn-full{width:100%}.hero{padding:78px 0 54px}.hero-grid{display:grid;grid-template-columns:1.02fr .98fr;gap:42px;align-items:center}.eyebrow,.section-tag{display:inline-flex;align-items:center;padding:9px 13px;border-radius:999px;background:rgba(85,255,49,.10);border:1px solid rgba(85,255,49,.24);color:var(--green2);text-transform:uppercase;font-weight:900;font-size:.78rem;letter-spacing:.08em}.hero h1,.page-hero h1,.section-head h2,.split h2,.cta-box h2{font-size:clamp(2.15rem,5vw,4.9rem);line-height:.96;letter-spacing:-.065em;margin:14px 0 18px}.hero h1 span{color:var(--green)}.lead,.page-hero p,.section-head p{font-size:1.12rem;line-height:1.75;color:#d9ead6;max-width:720px}.hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin:28px 0}.hero-list{display:grid;gap:10px;margin:0;padding:0;list-style:none}.hero-list li{color:var(--muted);display:flex;gap:10px}.hero-list li:before{content:"";width:10px;height:10px;border-radius:999px;background:var(--green);margin-top:.45rem;flex:none}.glass-card,.panel,.card,.notice-card,.compare-card,.material-card,.cta-box{background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.03));border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow)}.hero-card{padding:26px}.hero-logo{width:100%;height:auto;border-radius:22px;background:linear-gradient(90deg,var(--green),var(--lime));object-fit:contain}.mini-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}.mini-grid div{padding:18px;border-radius:18px;background:rgba(0,0,0,.22);border:1px solid var(--line);text-align:center}.mini-grid strong{display:block;font-size:1.35rem;color:var(--green2)}.mini-grid span{font-size:.86rem;color:var(--muted)}.section{padding:72px 0}.section.alt{background:rgba(0,0,0,.16);border-block:1px solid rgba(255,255,255,.05)}.section-head{text-align:center;max-width:850px;margin:0 auto 34px}.cards-3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.card{padding:28px}.card-icon{display:grid;place-items:center;width:42px;height:42px;border-radius:14px;background:var(--green);color:#111;font-weight:900}.card h3,.notice-card h3,.compare-card h3,.material-card h2,.panel h2{font-size:1.35rem;margin:14px 0 10px}.card p,.notice-card p,.compare-card li,.material-card li{color:var(--muted);line-height:1.65}.split{display:grid;grid-template-columns:1fr .85fr;gap:22px;align-items:center}.check-list{display:grid;grid-template-columns:1fr;gap:10px}.check-list.two-cols{grid-template-columns:repeat(2,1fr)}.check-list span{padding:13px 14px;border-radius:14px;background:rgba(85,255,49,.08);border:1px solid rgba(85,255,49,.18);font-weight:800}.notice-card{padding:30px}.price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.price-card{position:relative;padding:28px}.ribbon{display:inline-flex;padding:7px 11px;border-radius:999px;background:rgba(85,255,49,.12);color:var(--green2);border:1px solid rgba(85,255,49,.22);font-weight:900;font-size:.78rem}.price{font-size:2.45rem;font-weight:950;letter-spacing:-.05em;color:var(--green);margin:12px 0}.price small{font-size:1rem;color:var(--muted);font-weight:700}.price-card ul{margin:16px 0 22px;padding-left:18px;color:var(--muted);line-height:1.7}.compare-grid,.material-grid,.form-result-grid,.agenda-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.compare-card,.material-card{padding:30px}.compare-card.good,.material-card.ok{border-color:rgba(85,255,49,.28)}.material-card.no{border-color:rgba(255,107,95,.35)}.cta-section{padding:70px 0}.cta-box{text-align:center;padding:44px}.page-main{min-height:60vh}.page-hero{padding:60px 0 30px;background:linear-gradient(180deg,rgba(85,255,49,.08),transparent)}.timeline{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.timeline article{padding:24px;border-radius:22px;background:rgba(255,255,255,.05);border:1px solid var(--line)}.timeline span{color:var(--green);font-weight:950;font-size:1.6rem}.form{display:grid;gap:16px}.panel{padding:26px}.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}label{display:grid;gap:7px;color:#e8f5e5;font-weight:800}input,select,textarea{width:100%;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.06);color:var(--text);border-radius:14px;padding:13px 14px;outline:none}select option{color:#111}input:focus,select:focus,textarea:focus{border-color:rgba(85,255,49,.65);box-shadow:0 0 0 4px rgba(85,255,49,.10)}.result h3{margin-top:0}.result-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:18px 0}.result-item{padding:16px;border-radius:16px;background:rgba(0,0,0,.22);border:1px solid var(--line)}.result-item strong{display:block;font-size:1.5rem;color:var(--green2)}.calendar-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.calendar-legend{display:flex;gap:12px;align-items:center;color:var(--muted);margin:14px 0;flex-wrap:wrap}.dot{width:10px;height:10px;border-radius:50%;display:inline-block}.dot.free{background:var(--green)}.dot.partial{background:var(--warning)}.dot.full{background:var(--danger)}.calendar-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}.calendar-day,.calendar-weekday{min-height:72px;border-radius:14px;padding:8px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--text);text-align:left}.calendar-weekday{min-height:auto;text-align:center;color:var(--muted);font-weight:900;background:transparent;border:0}.calendar-day.disabled{opacity:.38}.calendar-day.free{border-color:rgba(85,255,49,.25)}.calendar-day.partial{border-color:rgba(255,209,102,.34)}.calendar-day.full{border-color:rgba(255,107,95,.34);cursor:not-allowed}.calendar-day.selected{outline:3px solid rgba(85,255,49,.45)}.calendar-day strong{display:block;font-size:1.1rem}.calendar-day small{color:var(--muted)}.selected-date{padding:13px 14px;border-radius:14px;background:rgba(85,255,49,.08);border:1px solid rgba(85,255,49,.2);font-weight:900}.form-alert{display:none;padding:14px;border-radius:14px;border:1px solid var(--line)}.form-alert.show{display:block}.form-alert.ok{border-color:rgba(85,255,49,.3);background:rgba(85,255,49,.08)}.form-alert.err{border-color:rgba(255,107,95,.35);background:rgba(255,107,95,.08)}.faq-list{display:grid;gap:12px;max-width:920px}.faq-list details{border:1px solid var(--line);border-radius:18px;padding:18px 20px;background:rgba(255,255,255,.04)}.faq-list summary{cursor:pointer;font-weight:900;font-size:1.05rem}.faq-list p{color:var(--muted);line-height:1.65}.legal{max-width:920px;line-height:1.75;color:#dcead8}.legal h2{color:var(--green2);margin-top:30px}.footer{padding:54px 0 22px;border-top:1px solid var(--line);background:#0c100c}.footer-grid{display:grid;grid-template-columns:1.15fr .85fr .65fr;gap:30px}.footer-logo{width:min(270px,80vw);height:auto;border-radius:16px;background:linear-gradient(90deg,var(--green),var(--lime));margin-bottom:16px}.footer h3{margin-top:0}.footer a{display:block;color:var(--muted);margin:8px 0;font-weight:700}.footer-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.footer-bottom{margin-top:30px;padding-top:18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:14px;color:var(--muted);font-size:.92rem}.floating-whats{position:fixed;right:18px;bottom:18px;z-index:70;background:linear-gradient(90deg,var(--green),var(--green2));color:#101510;border-radius:999px;padding:15px 18px;font-weight:950;box-shadow:0 16px 38px rgba(85,255,49,.20)}.admin-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}.admin-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}.admin-tabs button{border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--text);border-radius:999px;padding:10px 14px;font-weight:900}.admin-tabs button.active{background:var(--green);color:#101510}.admin-tab{display:none}.admin-tab.active{display:block}.editor-card{border:1px solid var(--line);border-radius:18px;padding:16px;margin:12px 0;background:rgba(255,255,255,.04)}.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;min-width:760px}th,td{padding:12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{color:var(--green2)}.login-panel{max-width:460px;margin:0 auto}
@media(max-width:980px){.menu-toggle{display:block}.menu{position:absolute;right:16px;left:16px;top:74px;display:none;flex-direction:column;align-items:stretch;background:#111711;border:1px solid var(--line);border-radius:22px;padding:16px;box-shadow:var(--shadow)}.menu.open{display:flex}.menu a{padding:10px}.hero-grid,.split,.compare-grid,.material-grid,.form-result-grid,.agenda-grid{grid-template-columns:1fr}.cards-3,.price-grid,.timeline{grid-template-columns:1fr 1fr}.footer-grid{grid-template-columns:1fr}.brand-logo{width:190px;height:50px}.hero{padding-top:50px}}
@media(max-width:640px){:root{--container:min(100% - 24px,1180px)}.nav{min-height:74px}.brand-logo{width:168px;height:46px}.hero h1,.page-hero h1,.section-head h2,.split h2,.cta-box h2{font-size:clamp(2rem,13vw,3.15rem)}.hero-actions .btn{width:100%}.cards-3,.price-grid,.timeline,.form-row,.mini-grid,.check-list.two-cols{grid-template-columns:1fr}.calendar-grid{gap:5px}.calendar-day{min-height:62px;padding:7px}.footer-bottom{flex-direction:column}.floating-whats{left:16px;right:16px;text-align:center;justify-content:center}.section{padding:52px 0}.hero-card,.panel,.card,.notice-card,.compare-card,.material-card,.cta-box{border-radius:20px;padding:22px}}


/* Ajuste final solicitado: logo do rodapé visível e acesso Admin oculto do rodapé */
.footer-logo{
  width:min(360px, 100%)!important;
  max-width:360px!important;
  height:auto!important;
  object-fit:contain!important;
  object-position:left center!important;
  padding:0!important;
  border-radius:0!important;
  background:transparent!important;
  box-shadow:none!important;
  filter:drop-shadow(0 12px 28px rgba(85,255,49,.16));
  margin-bottom:18px!important;
}
.footer a.footer-admin,
a.footer-admin{
  display:none!important;
  visibility:hidden!important;
}
.footer-grid{align-items:flex-start;}
@media(max-width:640px){
  .footer-logo{
    width:min(300px, 92vw)!important;
    max-width:300px!important;
  }
}

/* Ajuste final solicitado: cabeçalho colado ao início do conteúdo em todas as páginas */
main{margin-top:0!important;padding-top:0!important;}
.hero{
  padding-top:8px!important;
  padding-bottom:48px!important;
  margin-top:0!important;
}
.hero-grid{
  align-items:center;
  gap:36px;
}
.page-hero{
  padding-top:8px!important;
  padding-bottom:20px!important;
  margin-top:0!important;
  background:linear-gradient(180deg,rgba(85,255,49,.055),transparent);
}
.hero h1,
.page-hero h1{
  margin-top:8px!important;
  margin-bottom:16px!important;
}
.hero .eyebrow,
.page-hero .eyebrow{
  margin-top:0!important;
}
.page-main > .section:first-of-type{
  padding-top:42px!important;
}
@media(max-width:980px){
  .hero{
    padding-top:6px!important;
    padding-bottom:42px!important;
  }
  .page-hero{
    padding-top:6px!important;
    padding-bottom:18px!important;
  }
  .hero-grid{
    gap:28px;
  }
}
@media(max-width:640px){
  .hero{
    padding-top:4px!important;
    padding-bottom:36px!important;
  }
  .page-hero{
    padding-top:4px!important;
    padding-bottom:16px!important;
  }
  .hero h1,
  .page-hero h1{
    margin-top:7px!important;
    margin-bottom:14px!important;
  }
  .page-main > .section:first-of-type{
    padding-top:34px!important;
  }
}

/* Painel Admin - Rotas e combustível */
.route-admin-panel {
  display: grid;
  gap: 18px;
}

.route-admin-header {
  align-items: flex-start;
}

.route-admin-header p {
  max-width: 880px;
  margin: 8px 0 0;
}

.route-inline-actions,
.route-actions,
.route-save-row,
.route-toolbar,
.route-legend {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.route-admin-grid,
.route-panel-split {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.75fr);
  gap: 18px;
  align-items: start;
}

.route-card {
  position: relative;
  overflow: hidden;
  padding: clamp(16px, 2vw, 24px);
  border: 1px solid rgba(166, 255, 0, .16);
  border-radius: 24px;
  background: linear-gradient(180deg, rgba(18, 39, 28, .96), rgba(9, 21, 15, .94));
  box-shadow: 0 22px 70px rgba(0, 0, 0, .28);
}

.route-card::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(135deg, rgba(255,255,255,.07), transparent 38%);
}

.route-card > * {
  position: relative;
}

.route-card-highlight {
  background:
    radial-gradient(circle at 14% 10%, rgba(92,255,46,.18), transparent 28rem),
    linear-gradient(180deg, rgba(19, 54, 31, .98), rgba(7, 18, 12, .96));
}

.route-card h4 {
  margin: 0;
  font-size: clamp(1.05rem, 1.5vw, 1.35rem);
  letter-spacing: -.03em;
}

.route-result-grid,
.route-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.route-result-grid {
  margin: 16px 0;
}

.route-result-grid div,
.route-stat-card,
.route-insight-item {
  padding: 16px;
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 18px;
  background: rgba(0,0,0,.2);
}

.route-result-grid span,
.route-stat-card span,
.route-insight-item span {
  display: block;
  margin-bottom: 7px;
  color: var(--muted);
  font-size: .75rem;
  font-weight: 850;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.route-result-grid strong,
.route-stat-card strong {
  display: block;
  color: var(--green);
  font-size: clamp(1.05rem, 1.5vw, 1.5rem);
  letter-spacing: -.04em;
}

.route-settings-form {
  display: grid;
  gap: 12px;
}

.route-toolbar {
  justify-content: flex-end;
}

.route-toolbar .search-input {
  width: min(320px, 100%);
}

.route-toolbar .small-select {
  width: 190px;
}

.route-legend {
  margin-bottom: 14px;
  color: var(--muted);
  font-size: .84rem;
  font-weight: 800;
}

.route-table-wrap table {
  min-width: 1180px;
}

.route-table-wrap input {
  min-height: 38px;
  padding: 0 10px;
  border-radius: 12px;
}

.route-km-input {
  width: 86px;
}

.route-note-input {
  min-width: 180px;
}

.zone-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(255,255,255,.06);
  font-size: .76rem;
  font-weight: 850;
}

.dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 999px;
}

.zone-close { background: #55e68a; }
.zone-mid { background: #ffd84d; }
.zone-far { background: #ff9b68; }

.route-save-row {
  justify-content: space-between;
  margin-top: 14px;
}

.route-insights {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}

.route-insight-item strong {
  display: block;
  margin-bottom: 5px;
  color: var(--text);
}

.route-insight-item p {
  margin: 0;
  color: var(--muted);
  font-size: .9rem;
}

@media (max-width: 1080px) {
  .route-admin-grid,
  .route-panel-split {
    grid-template-columns: 1fr;
  }
  .route-result-grid,
  .route-stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .route-result-grid,
  .route-stats-grid {
    grid-template-columns: 1fr;
  }
  .route-toolbar,
  .route-inline-actions,
  .route-save-row,
  .route-actions {
    width: 100%;
  }
  .route-toolbar input,
  .route-toolbar select,
  .route-inline-actions .btn,
  .route-save-row .btn,
  .route-actions .btn,
  .route-actions a {
    width: 100%;
  }
}
.pill{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  min-height:34px;
  padding:0 12px;
  border-radius:999px;
  border:1px solid rgba(85,255,49,.24);
  background:rgba(85,255,49,.10);
  color:var(--green2);
  font-size:.76rem;
  font-weight:900;
  letter-spacing:.06em;
  text-transform:uppercase;
}
.helper-text{color:var(--muted);font-size:.9rem;line-height:1.55;margin:10px 0 0;}

/* =========================================================
   AJUSTE FINAL 2026-05-06
   - Rodapé com logo sem brilho estourado
   - Botões do rodapé legíveis
   - Cabeçalho mais próximo do conteúdo
   - Textos e seções com menos espaçamento em todas as páginas
   ========================================================= */
.topbar{
  background:rgba(11,18,12,.94)!important;
}
.nav{
  min-height:72px!important;
}
.brand-logo{
  width:clamp(168px,18vw,236px)!important;
  height:52px!important;
}
.menu{
  gap:13px!important;
}
.menu a:not(.btn){
  font-size:.9rem!important;
}
main,
.page-main{
  margin-top:0!important;
  padding-top:0!important;
}
.hero{
  padding-top:0!important;
  padding-bottom:34px!important;
}
.page-hero{
  padding-top:0!important;
  padding-bottom:14px!important;
  background:linear-gradient(180deg,rgba(85,255,49,.04),transparent 76%)!important;
}
.hero-grid{
  gap:24px!important;
}
.hero h1,
.page-hero h1,
.section-head h2,
.split h2,
.cta-box h2{
  margin-top:6px!important;
  margin-bottom:10px!important;
  line-height:1!important;
}
.eyebrow,
.section-tag{
  margin:0!important;
  padding:7px 12px!important;
}
.lead,
.page-hero p,
.section-head p,
.card p,
.notice-card p,
.compare-card li,
.material-card li,
.faq-list p,
.legal,
.helper-text{
  line-height:1.5!important;
}
p{
  margin-top:0;
  margin-bottom:10px;
}
.hero-actions{
  margin:18px 0!important;
  gap:12px!important;
}
.hero-list{
  gap:7px!important;
}
.hero-card{
  padding:22px!important;
}
.mini-grid{
  margin-top:12px!important;
  gap:10px!important;
}
.section{
  padding:46px 0!important;
}
.page-main > .section:first-of-type{
  padding-top:28px!important;
}
.section-head{
  margin-bottom:22px!important;
}
.cards-3,
.price-grid,
.compare-grid,
.material-grid,
.form-result-grid,
.agenda-grid,
.timeline,
.split{
  gap:14px!important;
}
.card,
.notice-card,
.compare-card,
.material-card,
.panel,
.cta-box{
  padding:22px!important;
}
.card h3,
.notice-card h3,
.compare-card h3,
.material-card h2,
.panel h2{
  margin:8px 0 8px!important;
}
.price-card{
  padding:22px!important;
}
.price{
  margin:8px 0!important;
}
.price-card ul{
  margin:10px 0 16px!important;
  line-height:1.48!important;
}
.form{
  gap:12px!important;
}
.form-row{
  gap:10px!important;
}
label{
  gap:5px!important;
}
input,
select,
textarea{
  padding:11px 13px!important;
}
.calendar-legend{
  margin:9px 0!important;
}
.calendar-grid{
  gap:6px!important;
}
.calendar-day{
  min-height:66px!important;
}
.faq-list{
  gap:10px!important;
}
.faq-list details{
  padding:15px 17px!important;
}
.footer{
  padding:34px 0 18px!important;
}
.footer-grid{
  gap:24px!important;
}
.footer-logo{
  width:min(340px,100%)!important;
  max-width:340px!important;
  height:auto!important;
  object-fit:contain!important;
  object-position:left center!important;
  padding:0!important;
  border-radius:0!important;
  background:transparent!important;
  box-shadow:none!important;
  filter:saturate(.82) brightness(.92)!important;
  opacity:.96!important;
  margin-bottom:12px!important;
}
.footer h3{
  margin-bottom:10px!important;
}
.footer a:not(.btn){
  margin:6px 0!important;
}
.footer-actions{
  margin-top:14px!important;
  gap:8px!important;
}
.footer .btn,
.footer a.btn{
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
  margin:0!important;
}
.footer .btn-primary,
.footer a.btn-primary{
  color:#101510!important;
}
.footer .btn-ghost,
.footer a.btn-ghost{
  color:var(--text)!important;
}
.footer-bottom{
  margin-top:20px!important;
  padding-top:12px!important;
}
.footer a.footer-admin,
a.footer-admin{
  display:none!important;
  visibility:hidden!important;
}
.admin-top{
  margin-bottom:12px!important;
}
.admin-tabs{
  margin-bottom:12px!important;
}
.route-admin-panel,
.route-settings-form,
.route-insights{
  gap:10px!important;
}
.route-card{
  padding:18px!important;
}
.route-result-grid{
  margin:12px 0!important;
}
.route-result-grid,
.route-stats-grid{
  gap:10px!important;
}
.route-result-grid div,
.route-stat-card,
.route-insight-item{
  padding:13px!important;
}
@media(max-width:980px){
  .nav{min-height:68px!important;}
  .brand-logo{width:188px!important;height:48px!important;}
  .menu{top:66px!important;}
  .hero{padding-top:0!important;padding-bottom:28px!important;}
  .page-hero{padding-top:0!important;padding-bottom:12px!important;}
  .section{padding:38px 0!important;}
}
@media(max-width:640px){
  .nav{min-height:64px!important;}
  .brand-logo{width:162px!important;height:44px!important;}
  .hero{padding-top:0!important;padding-bottom:24px!important;}
  .page-hero{padding-top:0!important;padding-bottom:10px!important;}
  .page-main > .section:first-of-type{padding-top:22px!important;}
  .section{padding:32px 0!important;}
  .hero h1,.page-hero h1,.section-head h2,.split h2,.cta-box h2{margin-bottom:9px!important;}
  .lead,.page-hero p,.section-head p{font-size:1.02rem!important;line-height:1.48!important;}
  .card,.notice-card,.compare-card,.material-card,.panel,.cta-box,.hero-card{padding:18px!important;}
  .footer-logo{width:min(300px,92vw)!important;max-width:300px!important;}
}


/* ==========================================================
   QA FINAL - ajustes globais de espaçamento, logo e responsividade
   ========================================================== */
:root{
  --section-tight:44px;
  --section-tight-mobile:30px;
}
.topbar{background:rgba(12,18,12,.92)!important;}
.nav{min-height:64px!important;padding-block:8px!important;}
.brand-logo{width:clamp(166px,17vw,230px)!important;height:50px!important;object-fit:contain!important;object-position:left center!important;background:transparent!important;border-radius:0!important;box-shadow:none!important;filter:none!important;}
.menu{gap:14px!important;}
.menu a:not(.btn){font-size:.91rem!important;}
.menu .btn{min-height:44px!important;padding-inline:18px!important;border-radius:14px!important;}
.page-main{margin-top:0!important;padding-top:0!important;}
.hero{padding-top:18px!important;padding-bottom:40px!important;}
.page-hero{padding-top:18px!important;padding-bottom:14px!important;background:linear-gradient(180deg,rgba(85,255,49,.055),transparent)!important;}
.page-main > .section:first-of-type{padding-top:24px!important;}
.section{padding-top:var(--section-tight)!important;padding-bottom:var(--section-tight)!important;}
.section.alt{padding-top:var(--section-tight)!important;padding-bottom:var(--section-tight)!important;}
.hero-grid{gap:24px!important;align-items:center!important;}
.hero h1,.page-hero h1,.section-head h2,.split h2,.cta-box h2{margin-top:6px!important;margin-bottom:10px!important;line-height:.98!important;}
.lead,.page-hero p,.section-head p,.card p,.notice-card p,.compare-card li,.material-card li,.legal,.faq-list p{line-height:1.52!important;}
.hero-actions{margin:18px 0!important;gap:10px!important;}
.hero-list{gap:7px!important;}
.hero-card{padding:24px!important;}
.mini-grid{margin-top:12px!important;gap:10px!important;}
.section-head{margin-bottom:22px!important;}
.cards-3,.price-grid,.compare-grid,.material-grid,.form-result-grid,.agenda-grid{gap:14px!important;}
.card,.notice-card,.compare-card,.material-card,.panel,.cta-box{padding:24px!important;}
.card h3,.notice-card h3,.compare-card h3,.material-card h2,.panel h2{margin-top:8px!important;margin-bottom:8px!important;}
.price{margin:8px 0!important;}
.price-card ul{margin:10px 0 16px!important;line-height:1.52!important;}
.form{gap:12px!important;}
.form-row{gap:12px!important;}
label{gap:5px!important;}
input,select,textarea{padding:12px 13px!important;}
.calendar-legend{margin:10px 0!important;}
.result-grid{gap:10px!important;margin:14px 0!important;}
.faq-list{gap:10px!important;}
.faq-list details{padding:16px 18px!important;}
.footer{padding-top:34px!important;padding-bottom:18px!important;background:#071007!important;}
.footer-grid{gap:28px!important;align-items:flex-start!important;}
.footer-logo{width:min(310px,92vw)!important;max-height:118px!important;height:auto!important;object-fit:contain!important;object-position:left center!important;background:transparent!important;border-radius:0!important;box-shadow:none!important;filter:none!important;margin-bottom:12px!important;}
.footer h3{margin:0 0 10px!important;}
.footer p{line-height:1.45!important;margin:0 0 12px!important;}
.footer a:not(.btn){margin:5px 0!important;}
.footer-actions{margin-top:14px!important;gap:8px!important;}
.footer .btn{min-height:42px!important;padding:0 15px!important;border-radius:14px!important;}
.footer-bottom{margin-top:18px!important;padding-top:14px!important;}
.footer a.footer-admin,a.footer-admin{display:none!important;visibility:hidden!important;}
.floating-whats{padding:13px 17px!important;}
.helper-text{color:var(--muted);font-size:.9rem;line-height:1.5;margin:8px 0 0;}
.admin-top{margin-bottom:12px!important;}
.admin-tabs{gap:7px!important;margin-bottom:14px!important;}
.editor-card{margin:10px 0!important;padding:14px!important;}
th,td{padding:10px!important;}
@media(max-width:980px){
  .nav{min-height:62px!important;}
  .brand-logo{width:180px!important;height:46px!important;}
  .menu{top:66px!important;gap:8px!important;}
  .hero{padding-top:8px!important;padding-bottom:34px!important;}
  .page-hero{padding-top:10px!important;padding-bottom:12px!important;}
  .section{padding-top:36px!important;padding-bottom:36px!important;}
  .footer-grid{grid-template-columns:1fr!important;gap:22px!important;}
}
@media(max-width:640px){
  :root{--container:min(100% - 24px,1180px)!important;}
  .nav{min-height:58px!important;padding-block:6px!important;}
  .brand-logo{width:156px!important;height:42px!important;}
  .menu-toggle{width:42px!important;height:42px!important;}
  .hero{padding-top:6px!important;padding-bottom:28px!important;}
  .page-hero{padding-top:8px!important;padding-bottom:10px!important;}
  .section,.section.alt{padding-top:var(--section-tight-mobile)!important;padding-bottom:var(--section-tight-mobile)!important;}
  .page-main > .section:first-of-type{padding-top:18px!important;}
  .hero h1,.page-hero h1,.section-head h2,.split h2,.cta-box h2{margin-bottom:8px!important;}
  .lead,.page-hero p,.section-head p{font-size:1rem!important;line-height:1.46!important;}
  .hero-actions .btn{width:100%!important;}
  .card,.notice-card,.compare-card,.material-card,.panel,.cta-box,.hero-card{padding:18px!important;border-radius:20px!important;}
  .footer{padding-top:28px!important;}
  .footer-logo{width:min(285px,92vw)!important;max-height:110px!important;}
  .footer-bottom{flex-direction:column!important;}
}

```


## script.js

```javascript
'use strict';

const ECO_DEFAULT = {
  businessName: 'EcoTonel', whatsapp: '5547997241551', email: 'contato@ecotonel.com.br', city: 'Balneário Camboriú/SC', dailyCapacity: 10, minAdvanceDays: 1, maxAdvanceDays: 120, emergencyFee: 70, extraDayFee: 15, dumpsterReferencePrice: 320,
  regionFees: { urbana: 0, metropolitana: 25, rural: 45 }, serviceAreas: 'Balneário Camboriú, Camboriú, Itajaí, Itapema e região sob consulta.'
};
const ECO_STATE = { settings: { ...ECO_DEFAULT }, packages: [], wasteTypes: [], availability: {}, month: new Date(), reservationInitialized: false, calculatorInitialized: false, calendarInitialized: false };
const ECO_CFG = window.ECOTONEL_CONFIG || {};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const getValue = (selector, fallback = '') => { const el = $(selector); return el ? String(el.value ?? '').trim() : fallback; };
const setText = (selector, value) => { const el = $(selector); if (el) el.textContent = value; };
function brl(value){ return Number(value || 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
function onlyDigits(value){ return String(value || '').replace(/\D/g,''); }
function fmtPhone(value){ const d=onlyDigits(value); if(d.length>=13)return `+${d.slice(0,2)} (${d.slice(2,4)}) ${d.slice(4,9)}-${d.slice(9,13)}`; if(d.length>=11)return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7,11)}`; return value || ''; }
function ymd(date){ const d=new Date(date); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function validApi(){ return ECO_CFG.APPS_SCRIPT_URL && !String(ECO_CFG.APPS_SCRIPT_URL).includes('COLE_AQUI'); }
async function api(action, payload = null){
  if(!validApi()) throw new Error('Integração ainda não configurada. Cole a URL do Apps Script no app-config.js.');
  const body = { action, siteToken: ECO_CFG.SITE_TOKEN || '', payload: payload || {} };
  try {
    const response = await fetch(ECO_CFG.APPS_SCRIPT_URL, { method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON.stringify(body), redirect:'follow' });
    const data = await response.json().catch(()=>({success:false,message:'Resposta inválida do Apps Script.'}));
    if(!response.ok || data.success === false) throw new Error(data.message || 'Falha na comunicação com o servidor.');
    return data;
  } catch (error) {
    return jsonpApi(body, error);
  }
}
function jsonpApi(body, originalError){
  return new Promise((resolve,reject)=>{
    const callbackName = 'ecotonelJsonp_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    const timeout = Number(ECO_CFG.REQUEST_TIMEOUT_MS || 20000);
    const script = document.createElement('script');
    const cleanup = () => { delete window[callbackName]; if(script.parentNode) script.parentNode.removeChild(script); clearTimeout(timer); };
    const timer = setTimeout(()=>{ cleanup(); reject(originalError || new Error('Tempo esgotado na comunicação com o Apps Script.')); }, timeout);
    window[callbackName] = (data) => { cleanup(); if(data && data.success === false) reject(new Error(data.message || 'Falha na comunicação com o servidor.')); else resolve(data); };
    const params = new URLSearchParams();
    params.set('callback', callbackName);
    params.set('request', JSON.stringify(body));
    script.onerror = () => { cleanup(); reject(originalError || new Error('Falha ao carregar resposta do Apps Script.')); };
    script.src = ECO_CFG.APPS_SCRIPT_URL + (ECO_CFG.APPS_SCRIPT_URL.includes('?') ? '&' : '?') + params.toString();
    document.body.appendChild(script);
  });
}
async function bootstrap(){
  try{ const data=await api('bootstrap'); ECO_STATE.settings={...ECO_DEFAULT,...(data.settings||{})}; ECO_STATE.packages=Array.isArray(data.packages)&&data.packages.length?data.packages:defaultPackages(); ECO_STATE.wasteTypes=Array.isArray(data.wasteTypes)&&data.wasteTypes.length?data.wasteTypes:defaultWasteTypes(); }
  catch(error){ ECO_STATE.packages=defaultPackages(); ECO_STATE.wasteTypes=defaultWasteTypes(); showIntegrationNotice(error.message); }
  applySettings(); renderPackages(); fillWasteSelects(); initCalculator(); initCalendar(); initReservation();
}
function showIntegrationNotice(message){ const el=$('#integrationNotice'); if(el){ el.className='form-alert show err'; el.textContent=message; } }
function defaultPackages(){ return [ {qty:1,ribbon:'Entrada',title:'1 tonel',price:80,description:'Ideal para pequenos reparos e limpeza leve.',bullets:['1 unidade de 200L','Retirada agendada','Atendimento regional']}, {qty:2,ribbon:'Mais procurado',title:'2 tonéis',price:150,description:'Melhor custo para reforma pequena.',bullets:['2 unidades de 200L','Melhor custo-benefício','Ideal para banheiro e cozinha']}, {qty:3,ribbon:'Obra em andamento',title:'3 tonéis',price:210,description:'Para equipes, pedreiros e recorrência.',bullets:['3 unidades de 200L','Mais capacidade','Condição sob consulta']} ]; }
function defaultWasteTypes(){ return [ {slug:'entulho_misto',label:'Entulho misto leve',pricePerUnit:80,qtyBaixa:1,qtyMedia:2,qtyAlta:3,note:'Mistura comum de obra leve.'}, {slug:'piso_revestimento',label:'Piso e revestimento',pricePerUnit:85,qtyBaixa:1,qtyMedia:2,qtyAlta:3,note:'Peso maior. Confirmar acesso.'}, {slug:'terra_areia',label:'Terra / areia ensacada',pricePerUnit:95,qtyBaixa:1,qtyMedia:2,qtyAlta:4,note:'Material pesado. Confirmar logística.'}, {slug:'gesso_madeira',label:'Gesso / madeira / drywall',pricePerUnit:88,qtyBaixa:1,qtyMedia:2,qtyAlta:3,note:'Informar segregação.'} ]; }
function applySettings(){ setText('#year',new Date().getFullYear()); $$('[data-setting="city"]').forEach(el=>{el.textContent=ECO_STATE.settings.city||ECO_DEFAULT.city;}); $$('[data-setting="email"]').forEach(el=>{el.textContent=ECO_STATE.settings.email||ECO_DEFAULT.email;}); $$('[data-setting="whatsappFormatted"]').forEach(el=>{el.textContent=fmtPhone(ECO_STATE.settings.whatsapp);}); const msg='Olá! Vim pelo site da EcoTonel e gostaria de solicitar atendimento.'; $$('.js-whatsapp-link').forEach(link=>{link.href=`https://wa.me/${onlyDigits(ECO_STATE.settings.whatsapp)}?text=${encodeURIComponent(msg)}`;link.target='_blank';link.rel='noopener';}); const path=location.pathname.split('/').pop()||'index.html'; $$('.menu a').forEach(link=>{if(link.getAttribute('href')===path)link.classList.add('active');}); }
function renderPackages(){ const wrap=$('#homePackages'); if(!wrap)return; wrap.innerHTML=ECO_STATE.packages.map(pkg=>`<article class="price-card glass-card"><span class="ribbon">${escapeHtml(pkg.ribbon||'Pacote')}</span><h3>${escapeHtml(pkg.title)}</h3><div class="price">${brl(pkg.price)} <small>/ base</small></div><p class="muted">${escapeHtml(pkg.description||'')}</p><ul>${toBullets(pkg.bullets).map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul><a class="btn btn-primary btn-full" href="agenda.html">Reservar ${escapeHtml(pkg.title)}</a></article>`).join(''); }
function toBullets(value){ if(Array.isArray(value))return value; try{return JSON.parse(value||'[]')||[];}catch(error){return String(value||'').split('\n').map(v=>v.trim()).filter(Boolean);} }
function fillWasteSelects(){ ['#calcWasteType','#reserveWasteType'].forEach(selector=>{ const select=$(selector); if(select)select.innerHTML=ECO_STATE.wasteTypes.map(waste=>`<option value="${escapeHtml(waste.slug)}">${escapeHtml(waste.label)}</option>`).join(''); }); }
function selectedWaste(slug){ return ECO_STATE.wasteTypes.find(waste=>waste.slug===slug)||ECO_STATE.wasteTypes[0]||defaultWasteTypes()[0]; }
function packageForQty(qty){ return ECO_STATE.packages.find(pkg=>Number(pkg.qty)===Number(qty)); }
function estimate({volume='media',wasteSlug='entulho_misto',region='urbana',urgency='programado',extraDays=0,workType='pequena_reforma',manualQty=null}){ const waste=selectedWaste(wasteSlug); const qtyMap={baixa:waste.qtyBaixa||1,media:waste.qtyMedia||2,alta:waste.qtyAlta||3}; let qty=manualQty?Number(manualQty):Number(qtyMap[volume]||1); if(workType==='banheiro_cozinha'||workType==='obra_comercial')qty+=1; qty=Math.max(1,qty); const pkg=packageForQty(qty); const base=pkg?Number(pkg.price):Number(waste.pricePerUnit||80)*qty; const regionFees=ECO_STATE.settings.regionFees||ECO_DEFAULT.regionFees; const total=base+Number(regionFees[region]||0)+(urgency==='emergencia'?Number(ECO_STATE.settings.emergencyFee||0):0)+Math.max(0,Number(extraDays||0))*Number(ECO_STATE.settings.extraDayFee||0); const dumpster=Number(ECO_STATE.settings.dumpsterReferencePrice||320); return {qty,total,dumpster,economy:Math.max(0,dumpster-total),waste}; }
function initCalculator(){ const form=$('#calculatorForm'); if(!form||ECO_STATE.calculatorInitialized)return; ECO_STATE.calculatorInitialized=true; form.addEventListener('submit',event=>{ event.preventDefault(); const result=$('#calculatorResult'); const calc=estimate({workType:getValue('#calcWorkType','pequena_reforma'),volume:getValue('#calcVolume','media'),wasteSlug:getValue('#calcWasteType','entulho_misto'),region:getValue('#calcRegion','urbana'),urgency:getValue('#calcUrgency','programado'),extraDays:getValue('#calcExtraDays','0')}); if(!result)return; result.innerHTML=`<h2>Resultado estimado</h2><div class="result-grid"><div class="result-item"><span>Quantidade sugerida</span><strong>${calc.qty} tonel${calc.qty>1?'éis':''}</strong></div><div class="result-item"><span>Valor aproximado</span><strong>${brl(calc.total)}</strong></div><div class="result-item"><span>Caçamba referência</span><strong>${brl(calc.dumpster)}</strong></div><div class="result-item"><span>Economia estimada</span><strong>${brl(calc.economy)}</strong></div></div><p class="muted">${escapeHtml(calc.waste.note||'')}</p><a class="btn btn-primary" href="https://wa.me/${onlyDigits(ECO_STATE.settings.whatsapp)}?text=${encodeURIComponent('Olá! Fiz uma simulação no site da EcoTonel e gostaria de confirmar o orçamento.')}" target="_blank" rel="noopener">Confirmar pelo WhatsApp</a>`; }); }
function monthStart(date){ return new Date(date.getFullYear(),date.getMonth(),1); }
async function loadAvailability(){ const month=ymd(monthStart(ECO_STATE.month)).slice(0,7); try{ const data=await api('availability',{month}); ECO_STATE.availability=data.days||{}; }catch(error){ ECO_STATE.availability={}; showIntegrationNotice(error.message); } renderCalendar(); }
function initCalendar(){ if(!$('#calendarGrid')||ECO_STATE.calendarInitialized)return; ECO_STATE.calendarInitialized=true; $('#prevMonth')?.addEventListener('click',()=>{ECO_STATE.month=new Date(ECO_STATE.month.getFullYear(),ECO_STATE.month.getMonth()-1,1);loadAvailability();}); $('#nextMonth')?.addEventListener('click',()=>{ECO_STATE.month=new Date(ECO_STATE.month.getFullYear(),ECO_STATE.month.getMonth()+1,1);loadAvailability();}); loadAvailability(); }
function renderCalendar(){ const grid=$('#calendarGrid'); if(!grid)return; const current=ECO_STATE.month; const first=new Date(current.getFullYear(),current.getMonth(),1); const last=new Date(current.getFullYear(),current.getMonth()+1,0); setText('#calendarTitle',first.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})); let html=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(day=>`<div class="calendar-weekday">${day}</div>`).join(''); for(let i=0;i<first.getDay();i+=1)html+='<div></div>'; const today=new Date(); today.setHours(0,0,0,0); for(let day=1;day<=last.getDate();day+=1){ const date=new Date(current.getFullYear(),current.getMonth(),day); const key=ymd(date); const info=ECO_STATE.availability[key]||{reserved:0,capacity:ECO_STATE.settings.dailyCapacity,remaining:ECO_STATE.settings.dailyCapacity,status:'free'}; const remaining=Number(info.remaining??ECO_STATE.settings.dailyCapacity); const reserved=Number(info.reserved||0); const disabled=date<today||remaining<=0; const status=remaining<=0?'full':reserved>0?'partial':'free'; html+=`<button type="button" class="calendar-day ${status} ${disabled?'disabled':''}" data-date="${key}" ${disabled?'disabled':''}><strong>${day}</strong><small>${reserved} reservado(s)<br>${remaining} disponível(is)</small></button>`; } grid.innerHTML=html; $$('.calendar-day:not(.disabled)').forEach(btn=>btn.addEventListener('click',()=>selectDate(btn.dataset.date))); setText('#calendarInfo',`Capacidade padrão: ${ECO_STATE.settings.dailyCapacity} tonel(is) por dia.`); }
function selectDate(date){ const input=$('#reservationDate'); if(input)input.value=date; setText('#selectedDateLabel',new Date(`${date}T00:00:00`).toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long',year:'numeric'})); $$('.calendar-day').forEach(btn=>btn.classList.toggle('selected',btn.dataset.date===date)); }
function buildReservationPayload(form){ const formData=new FormData(form); const payload=Object.fromEntries(formData.entries()); payload.reservationDate=getValue('#reservationDate',payload.reservationDate||''); payload.customerName=getValue('#customerName',payload.customerName||payload.nome||payload.name||''); payload.whatsapp=getValue('#customerWhatsapp',payload.whatsapp||''); payload.email=getValue('#customerEmail',payload.email||''); payload.cep=getValue('#customerCep',payload.cep||''); payload.address=getValue('#customerAddress',payload.address||''); payload.number=getValue('#customerNumber',payload.number||''); payload.complement=getValue('#customerComplement',payload.complement||''); payload.district=getValue('#customerDistrict',payload.district||''); payload.city=getValue('#customerCity',payload.city||ECO_STATE.settings.city||ECO_DEFAULT.city); payload.referencePoint=getValue('#referencePoint',payload.referencePoint||''); payload.floorInfo=getValue('#floorInfo',payload.floorInfo||''); payload.hasElevator=getValue('#hasElevator',payload.hasElevator||''); payload.barrelsQty=Math.max(1,Number(getValue('#barrelsQty',payload.barrelsQty||'1'))||1); payload.serviceType=getValue('#serviceType',payload.serviceType||'programado'); payload.extraDays=Math.max(0,Number(getValue('#extraDays',payload.extraDays||'0'))||0); payload.cartNeeded=getValue('#cartNeeded',payload.cartNeeded||'nao'); payload.wasteType=getValue('#reserveWasteType',payload.wasteType||'entulho_misto'); payload.materialDescription=getValue('#materialDescription',payload.materialDescription||''); payload.notes=getValue('#reserveNotes',payload.notes||''); payload.website=''; const honeypot=$('#website'); if(honeypot) payload.website=honeypot.value; const calc=estimate({wasteSlug:payload.wasteType,urgency:payload.serviceType,extraDays:payload.extraDays,manualQty:payload.barrelsQty}); payload.estimatedValue=calc.total; return payload; }
function validateReservation(payload){ const rules=[['reservationDate','Selecione uma data no calendário.'],['customerName','Informe o nome do cliente.'],['whatsapp','Informe o WhatsApp do cliente.'],['address','Informe o endereço.'],['number','Informe o número.'],['district','Informe o bairro.']]; for(const [field,message] of rules){ if(!String(payload[field]??'').trim())return message; } if(Number(payload.barrelsQty)<1)return 'Informe ao menos 1 tonel.'; return ''; }
function initReservation(){ const form=$('#reserveForm'); if(!form||ECO_STATE.reservationInitialized)return; ECO_STATE.reservationInitialized=true; form.addEventListener('submit',async event=>{ event.preventDefault(); const alert=$('#reserveAlert'); if(alert)alert.className='form-alert'; const payload=buildReservationPayload(form); const validationMessage=validateReservation(payload); if(validationMessage){showAlert(alert,'err',validationMessage);return;} const submitButton=form.querySelector('[type="submit"]'); if(submitButton)submitButton.disabled=true; try{ const data=await api('reserve',payload); showAlert(alert,'ok',`Reserva recebida! Código ${data.code}. Nossa equipe vai confirmar pelo WhatsApp.`); form.reset(); const city=$('#customerCity'); if(city)city.value=ECO_STATE.settings.city||ECO_DEFAULT.city; setText('#selectedDateLabel','Selecione uma data no calendário'); await loadAvailability(); }catch(error){ showAlert(alert,'err',error.message); }finally{ if(submitButton)submitButton.disabled=false; } }); }
function showAlert(element,type,message){ if(!element)return; element.className=`form-alert show ${type}`; element.textContent=message; }
function escapeHtml(value){ return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char])); }
document.addEventListener('DOMContentLoaded',()=>{ const toggle=$('#menuToggle'); const menu=$('#siteMenu'); if(toggle&&menu){toggle.addEventListener('click',()=>{menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(menu.classList.contains('open')));});} bootstrap(); });

```


## admin.js

```javascript
(function () {
'use strict';

const A$ = (selector, root = document) => root.querySelector(selector);
const A$$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const AC = window.ECOTONEL_CONFIG || {};

let ADMIN = {
  settings: {},
  packages: [],
  wasteTypes: [],
  reservations: [],
  routeSettings: {},
  routes: []
};

const DEFAULT_ROUTE_SETTINGS = {
  origin: 'Rua São Pedro, São Francisco de Assis, Camboriú - SC, 88340-608',
  consumptionKmL: 8.5,
  fuelPrice: 6.2,
  marginPercent: 15,
  minFee: 25,
  defaultTripMode: 'round',
  defaultTripQty: 1
};

function hasApi() {
  return AC.APPS_SCRIPT_URL && !String(AC.APPS_SCRIPT_URL).includes('COLE_AQUI');
}

function getAdminToken() {
  return sessionStorage.getItem('ecotonel_admin_token') || '';
}

function setAdminToken(token) {
  if (token) sessionStorage.setItem('ecotonel_admin_token', token);
}

function clearAdminToken() {
  sessionStorage.removeItem('ecotonel_admin_token');
}

async function adminApi(action, payload = {}) {
  if (!hasApi()) throw new Error('Configure a URL do Apps Script em app-config.js antes de usar o painel.');

  const body = {
    action,
    siteToken: AC.SITE_TOKEN || '',
    adminToken: getAdminToken(),
    payload
  };

  const bodyText = JSON.stringify(body);
  const canUseJsonp = bodyText.length < 7000;
  const preferJsonp = ['admin_login', 'admin_status', 'admin_dashboard', 'admin_logout'].includes(action) || canUseJsonp;

  if (preferJsonp && canUseJsonp) {
    try {
      return await adminJsonp(body, null);
    } catch (jsonpError) {
      try {
        return await adminPost(body);
      } catch (postError) {
        throw new Error(postError?.message || jsonpError?.message || 'Falha na comunicação com o Apps Script.');
      }
    }
  }

  try {
    return await adminPost(body);
  } catch (postError) {
    if (canUseJsonp) return adminJsonp(body, postError);
    throw new Error(postError?.message || 'Falha ao salvar. Verifique se o Web App do Apps Script foi implantado novamente.');
  }
}

async function adminPost(body) {
  const response = await fetch(AC.APPS_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
    redirect: 'follow'
  });
  const data = await response.json().catch(() => ({ success: false, message: 'Resposta inválida do Apps Script.' }));
  if (!response.ok || data.success === false) throw new Error(data.message || 'Erro no servidor.');
  return data;
}

function adminJsonp(body, originalError) {
  return new Promise((resolve, reject) => {
    const callbackName = 'ecotonelAdminJsonp_' + Date.now() + '_' + Math.random().toString(36).slice(2);
    const timeout = Number(AC.REQUEST_TIMEOUT_MS || 20000);
    const script = document.createElement('script');
    const cleanup = () => {
      delete window[callbackName];
      if (script.parentNode) script.parentNode.removeChild(script);
      clearTimeout(timer);
    };
    const timer = setTimeout(() => {
      cleanup();
      reject(originalError || new Error('Tempo esgotado na comunicação com o Apps Script.'));
    }, timeout);

    window[callbackName] = (data) => {
      cleanup();
      if (data && data.success === false) reject(new Error(data.message || 'Erro no servidor.'));
      else resolve(data);
    };

    const params = new URLSearchParams();
    params.set('callback', callbackName);
    params.set('request', JSON.stringify(body));
    script.onerror = () => {
      cleanup();
      reject(originalError || new Error('Falha ao carregar resposta do Apps Script.'));
    };
    script.src = AC.APPS_SCRIPT_URL + (AC.APPS_SCRIPT_URL.includes('?') ? '&' : '?') + params.toString();
    document.body.appendChild(script);
  });
}

function alertBox(id, type, message) {
  const element = A$(id);
  if (!element) return;
  element.className = `form-alert show ${type}`;
  element.textContent = message;
}

function clearAlert(id) {
  const element = A$(id);
  if (!element) return;
  element.className = 'form-alert';
  element.textContent = '';
}

async function check() {
  try {
    if (!getAdminToken()) {
      showLogin();
      return;
    }
    const status = await adminApi('admin_status');
    if (status.logged) {
      showDash();
      await loadDash();
    } else {
      clearAdminToken();
      showLogin();
    }
  } catch (error) {
    clearAdminToken();
    showLogin();
    alertBox('#loginAlert', 'err', error.message || 'Não foi possível validar o acesso administrativo.');
  }
}

function showLogin() {
  A$('#loginPanel')?.classList.remove('hidden');
  A$('#adminDashboard')?.classList.add('hidden');
}

function showDash() {
  A$('#loginPanel')?.classList.add('hidden');
  A$('#adminDashboard')?.classList.remove('hidden');
}

async function loadDash() {
  try {
    const data = await adminApi('admin_dashboard');
    ADMIN = {
      settings: data.settings || {},
      packages: Array.isArray(data.packages) ? data.packages : [],
      wasteTypes: Array.isArray(data.wasteTypes) ? data.wasteTypes : [],
      reservations: Array.isArray(data.reservations) ? data.reservations : [],
      routeSettings: data.routeSettings || DEFAULT_ROUTE_SETTINGS,
      routes: Array.isArray(data.routes) ? data.routes : []
    };
    fillSettings();
    renderPackages();
    renderWaste();
    renderReservations();
    renderRoutesPanel();
  } catch (error) {
    alertBox('#loginAlert', 'err', error.message);
    alertBox('#settingsAlert', 'err', error.message);
  }
}

function fillSettings() {
  const settings = ADMIN.settings || {};
  const map = {
    setBusinessName: 'businessName',
    setWhatsapp: 'whatsapp',
    setEmail: 'email',
    setCity: 'city',
    setDailyCapacity: 'dailyCapacity',
    setMinAdvance: 'minAdvanceDays',
    setMaxAdvance: 'maxAdvanceDays',
    setDumpster: 'dumpsterReferencePrice',
    setEmergencyFee: 'emergencyFee',
    setExtraDayFee: 'extraDayFee',
    setServiceAreas: 'serviceAreas'
  };
  Object.entries(map).forEach(([id, key]) => {
    const input = A$('#' + id);
    if (input) input.value = settings[key] ?? '';
  });
}

function renderPackages() {
  const wrapper = A$('#packagesEditor');
  if (!wrapper) return;
  wrapper.innerHTML = (ADMIN.packages || []).map((pkg, index) => packageHtml(pkg, index)).join('');
  A$$('[data-remove-package]').forEach((button) => {
    button.onclick = () => {
      ADMIN.packages.splice(Number(button.dataset.removePackage), 1);
      renderPackages();
    };
  });
}

function packageHtml(pkg, index) {
  return `<div class="editor-card"><div class="form-row"><label>Título<input data-pkg="title" data-i="${index}" value="${esc(pkg.title)}"></label><label>Selo<input data-pkg="ribbon" data-i="${index}" value="${esc(pkg.ribbon)}"></label></div><div class="form-row"><label>Quantidade<input type="number" data-pkg="qty" data-i="${index}" value="${Number(pkg.qty || 1)}"></label><label>Preço<input type="number" data-pkg="price" data-i="${index}" value="${Number(pkg.price || 0)}"></label></div><label>Descrição<textarea data-pkg="description" data-i="${index}">${esc(pkg.description)}</textarea></label><label>Bullets, um por linha<textarea data-pkg="bullets" data-i="${index}">${toBullets(pkg.bullets).join('\n')}</textarea></label><button class="btn btn-ghost btn-sm" data-remove-package="${index}" type="button">Remover</button></div>`;
}

function renderWaste() {
  const wrapper = A$('#wasteEditor');
  if (!wrapper) return;
  wrapper.innerHTML = (ADMIN.wasteTypes || []).map((item, index) => `<div class="editor-card"><div class="form-row"><label>Slug<input data-waste="slug" data-i="${index}" value="${esc(item.slug)}"></label><label>Nome<input data-waste="label" data-i="${index}" value="${esc(item.label)}"></label></div><div class="form-row"><label>Preço por unidade<input type="number" data-waste="pricePerUnit" data-i="${index}" value="${Number(item.pricePerUnit || 0)}"></label><label>Baixa<input type="number" data-waste="qtyBaixa" data-i="${index}" value="${Number(item.qtyBaixa || 1)}"></label></div><div class="form-row"><label>Média<input type="number" data-waste="qtyMedia" data-i="${index}" value="${Number(item.qtyMedia || 2)}"></label><label>Alta<input type="number" data-waste="qtyAlta" data-i="${index}" value="${Number(item.qtyAlta || 3)}"></label></div><label>Observação<textarea data-waste="note" data-i="${index}">${esc(item.note)}</textarea></label><button class="btn btn-ghost btn-sm" data-remove-waste="${index}" type="button">Remover</button></div>`).join('');
  A$$('[data-remove-waste]').forEach((button) => {
    button.onclick = () => {
      ADMIN.wasteTypes.splice(Number(button.dataset.removeWaste), 1);
      renderWaste();
    };
  });
}

function renderReservations() {
  const tbody = A$('#reservationsTable');
  if (!tbody) return;
  tbody.innerHTML = (ADMIN.reservations || []).map((reservation) => `<tr><td>${brDate(reservation.reservationDate)}<br><small>${esc(reservation.code)}</small></td><td>${esc(reservation.customerName)}</td><td>${esc(reservation.whatsapp)}</td><td>${esc(reservation.address)}, ${esc(reservation.number)}<br>${esc(reservation.district)} - ${esc(reservation.city)}</td><td>${Number(reservation.barrelsQty || 0)}</td><td><select data-status="${esc(reservation.id)}"><option value="pending" ${reservation.status === 'pending' ? 'selected' : ''}>Pendente</option><option value="confirmed" ${reservation.status === 'confirmed' ? 'selected' : ''}>Confirmada</option><option value="completed" ${reservation.status === 'completed' ? 'selected' : ''}>Concluída</option><option value="cancelled" ${reservation.status === 'cancelled' ? 'selected' : ''}>Cancelada</option></select></td><td><button class="btn btn-secondary btn-sm" data-save-status="${esc(reservation.id)}" type="button">Salvar</button></td></tr>`).join('');

  A$$('[data-save-status]').forEach((button) => {
    button.onclick = async () => {
      try {
        const id = button.dataset.saveStatus;
        const statusInput = A$(`[data-status="${CSS.escape(id)}"]`);
        const status = statusInput ? statusInput.value : 'pending';
        await adminApi('admin_update_reservation', { id, status });
        await loadDash();
        alertBox('#reservationsAlert', 'ok', 'Status atualizado.');
      } catch (error) {
        alertBox('#reservationsAlert', 'err', error.message);
      }
    };
  });
}

function renderRoutesPanel() {
  fillRouteSettingsForm();
  populateRouteSelectors();
  renderRouteStats();
  renderRoutesTable();
  renderRouteInsights();
  updateRouteCalculator();
}

function routeSettings() {
  return {
    ...DEFAULT_ROUTE_SETTINGS,
    ...(ADMIN.routeSettings || {})
  };
}

function fillRouteSettingsForm() {
  const settings = routeSettings();
  setValue('#routeOriginInput', settings.origin);
  setValue('#routeConsumptionInput', numberValue(settings.consumptionKmL, DEFAULT_ROUTE_SETTINGS.consumptionKmL));
  setValue('#routeFuelPriceInput', numberValue(settings.fuelPrice, DEFAULT_ROUTE_SETTINGS.fuelPrice));
  setValue('#routeMarginInput', numberValue(settings.marginPercent, DEFAULT_ROUTE_SETTINGS.marginPercent));
  setValue('#routeMinFeeInput', numberValue(settings.minFee, DEFAULT_ROUTE_SETTINGS.minFee));
  setValue('#routeTripMode', settings.defaultTripMode || 'round');
  setValue('#routeTripQty', numberValue(settings.defaultTripQty, 1));
}

function collectRouteSettingsForm() {
  return {
    origin: cleanValue(A$('#routeOriginInput')?.value, DEFAULT_ROUTE_SETTINGS.origin),
    consumptionKmL: numberValue(A$('#routeConsumptionInput')?.value, DEFAULT_ROUTE_SETTINGS.consumptionKmL),
    fuelPrice: numberValue(A$('#routeFuelPriceInput')?.value, DEFAULT_ROUTE_SETTINGS.fuelPrice),
    marginPercent: numberValue(A$('#routeMarginInput')?.value, DEFAULT_ROUTE_SETTINGS.marginPercent),
    minFee: numberValue(A$('#routeMinFeeInput')?.value, DEFAULT_ROUTE_SETTINGS.minFee),
    defaultTripMode: A$('#routeTripMode')?.value || 'round',
    defaultTripQty: Math.max(1, Math.floor(numberValue(A$('#routeTripQty')?.value, 1)))
  };
}

function populateRouteSelectors() {
  const citySelect = A$('#routeCitySelect');
  const neighborhoodSelect = A$('#routeNeighborhoodSelect');
  const datalist = A$('#routeCityOptions');
  if (!citySelect || !neighborhoodSelect) return;

  const routes = activeRoutes();
  const cities = unique(routes.map((route) => route.city)).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const currentCity = citySelect.value || cities[0] || '';
  citySelect.innerHTML = cities.map((city) => `<option value="${esc(city)}">${esc(city)}</option>`).join('');
  citySelect.value = cities.includes(currentCity) ? currentCity : (cities[0] || '');

  const filtered = routes.filter((route) => route.city === citySelect.value);
  const currentNeighborhood = neighborhoodSelect.value || filtered[0]?.name || '';
  neighborhoodSelect.innerHTML = filtered.map((route) => `<option value="${esc(route.id)}">${esc(route.name)}</option>`).join('');
  const found = filtered.find((route) => route.id === currentNeighborhood || route.name === currentNeighborhood);
  neighborhoodSelect.value = found ? found.id : (filtered[0]?.id || '');

  if (datalist) datalist.innerHTML = cities.map((city) => `<option value="${esc(city)}"></option>`).join('');
  const cityPill = A$('#routeSelectedCityPill');
  if (cityPill) cityPill.textContent = citySelect.value || 'Destino';
}

function activeRoutes() {
  return (ADMIN.routes || []).filter((route) => String(route.active) !== 'false' && route.name && route.city);
}

function selectedRoute() {
  const id = A$('#routeNeighborhoodSelect')?.value;
  return activeRoutes().find((route) => String(route.id) === String(id)) || activeRoutes()[0] || null;
}

function calculateRoute(route, settings = routeSettings(), override = {}) {
  if (!route) {
    return { kmOneWay: 0, kmTotal: 0, liters: 0, fuelCost: 0, suggestedFee: 0, zone: 'Próximo' };
  }
  const tripMode = override.tripMode || settings.defaultTripMode || 'round';
  const tripQty = Math.max(1, Math.floor(numberValue(override.tripQty ?? settings.defaultTripQty, 1)));
  const oneWay = numberValue(route.kmOneWay, 0);
  const multiplier = tripMode === 'oneway' ? 1 : 2;
  const kmTotal = oneWay * multiplier * tripQty;
  const consumption = Math.max(1, numberValue(settings.consumptionKmL, DEFAULT_ROUTE_SETTINGS.consumptionKmL));
  const fuelPrice = Math.max(0, numberValue(settings.fuelPrice, DEFAULT_ROUTE_SETTINGS.fuelPrice));
  const margin = Math.max(0, numberValue(settings.marginPercent, DEFAULT_ROUTE_SETTINGS.marginPercent));
  const minFee = Math.max(0, numberValue(settings.minFee, DEFAULT_ROUTE_SETTINGS.minFee));
  const liters = kmTotal / consumption;
  const fuelCost = liters * fuelPrice;
  const suggestedFee = Math.max(minFee, fuelCost * (1 + margin / 100));
  return {
    kmOneWay: oneWay,
    kmTotal,
    liters,
    fuelCost,
    suggestedFee,
    zone: routeZone(oneWay)
  };
}

function updateRouteCalculator() {
  const route = selectedRoute();
  const settings = routeSettings();
  const tripMode = A$('#routeTripMode')?.value || settings.defaultTripMode || 'round';
  const tripQty = Math.max(1, Math.floor(numberValue(A$('#routeTripQty')?.value, settings.defaultTripQty || 1)));
  const result = calculateRoute(route, settings, { tripMode, tripQty });

  setText('#routeResultKm', formatKm(result.kmTotal));
  setText('#routeResultLiters', formatLiters(result.liters));
  setText('#routeResultFuel', formatCurrency(result.fuelCost));
  setText('#routeResultFee', formatCurrency(result.suggestedFee));

  const mapLink = A$('#routeMapLink');
  if (mapLink && route) {
    const destination = `${route.name}, ${route.city}, SC`;
    const params = new URLSearchParams({ api: '1', origin: settings.origin, destination });
    mapLink.href = 'https://www.google.com/maps/dir/?' + params.toString();
  }

  const cityPill = A$('#routeSelectedCityPill');
  if (cityPill) cityPill.textContent = route ? route.city : 'Destino';
}

function renderRouteStats() {
  const grid = A$('#routeStatsGrid');
  if (!grid) return;
  const routes = activeRoutes();
  const settings = routeSettings();
  const costs = routes.map((route) => calculateRoute(route, settings));
  const avgFee = costs.length ? costs.reduce((sum, item) => sum + item.suggestedFee, 0) / costs.length : 0;
  const farthest = routes.reduce((best, route) => numberValue(route.kmOneWay, 0) > numberValue(best?.kmOneWay, 0) ? route : best, null);
  const cities = unique(routes.map((route) => route.city)).length;
  grid.innerHTML = [
    { label: 'Bairros cadastrados', value: String(routes.length) },
    { label: 'Cidades / regiões', value: String(cities) },
    { label: 'Taxa média sugerida', value: formatCurrency(avgFee) },
    { label: 'Rota mais distante', value: farthest ? `${farthest.name} · ${formatKm(farthest.kmOneWay)}` : '-' }
  ].map((card) => `<div class="route-stat-card"><span>${esc(card.label)}</span><strong>${esc(card.value)}</strong></div>`).join('');
}

function renderRoutesTable() {
  const tbody = A$('#routesFuelTable');
  if (!tbody) return;
  const settings = routeSettings();
  const search = cleanValue(A$('#routeSearchInput')?.value, '').toLowerCase();
  const sort = A$('#routeSortSelect')?.value || 'city';
  let rows = activeRoutes().filter((route) => `${route.city} ${route.name} ${route.note || ''}`.toLowerCase().includes(search));

  rows.sort((a, b) => {
    const ca = calculateRoute(a, settings).suggestedFee;
    const cb = calculateRoute(b, settings).suggestedFee;
    if (sort === 'distanceAsc') return numberValue(a.kmOneWay, 0) - numberValue(b.kmOneWay, 0);
    if (sort === 'distanceDesc') return numberValue(b.kmOneWay, 0) - numberValue(a.kmOneWay, 0);
    if (sort === 'costDesc') return cb - ca;
    return String(a.city).localeCompare(String(b.city), 'pt-BR') || String(a.name).localeCompare(String(b.name), 'pt-BR');
  });

  tbody.innerHTML = rows.map((route) => {
    const result = calculateRoute(route, settings);
    const index = ADMIN.routes.findIndex((item) => String(item.id) === String(route.id));
    const zone = result.zone;
    const zoneClass = zone === 'Próximo' ? 'zone-close' : zone === 'Médio' ? 'zone-mid' : 'zone-far';
    return `<tr data-route-row="${esc(route.id)}"><td>${esc(route.city)}</td><td><strong>${esc(route.name)}</strong></td><td><span class="zone-badge"><i class="dot ${zoneClass}"></i>${zone}</span></td><td><input class="route-km-input" data-route-field="kmOneWay" data-route-index="${index}" min="0" step="0.1" type="number" value="${numberValue(route.kmOneWay, 0)}"></td><td>${formatKm(result.kmTotal)}</td><td>${formatLiters(result.liters)}</td><td>${formatCurrency(result.fuelCost)}</td><td>${formatCurrency(result.suggestedFee)}</td><td><input class="route-note-input" data-route-field="note" data-route-index="${index}" type="text" value="${esc(route.note || '')}"></td><td><button class="btn btn-ghost btn-sm" data-remove-route="${index}" type="button">Excluir</button></td></tr>`;
  }).join('');

  A$$('[data-route-field]').forEach((input) => {
    input.addEventListener('input', () => {
      const index = Number(input.dataset.routeIndex);
      const field = input.dataset.routeField;
      if (!ADMIN.routes[index]) return;
      ADMIN.routes[index][field] = field === 'kmOneWay' ? numberValue(input.value, 0) : input.value;
      renderRouteStats();
      updateRouteCalculator();
    });
  });

  A$$('[data-remove-route]').forEach((button) => {
    button.onclick = () => {
      const index = Number(button.dataset.removeRoute);
      if (!ADMIN.routes[index]) return;
      if (!confirm('Deseja remover essa rota do painel?')) return;
      ADMIN.routes.splice(index, 1);
      populateRouteSelectors();
      renderRoutesTable();
      renderRouteStats();
      renderRouteInsights();
      updateRouteCalculator();
    };
  });
}

function renderRouteInsights() {
  const wrapper = A$('#routeInsightsList');
  if (!wrapper) return;
  const routes = activeRoutes();
  const byCity = routes.reduce((acc, route) => {
    acc[route.city] = acc[route.city] || [];
    acc[route.city].push(route);
    return acc;
  }, {});
  const farRoutes = routes.filter((route) => numberValue(route.kmOneWay, 0) > 20).length;
  const closest = routes.reduce((best, route) => numberValue(route.kmOneWay, 0) < numberValue(best?.kmOneWay, Infinity) ? route : best, null);
  const biggestCity = Object.entries(byCity).sort((a, b) => b[1].length - a[1].length)[0];
  wrapper.innerHTML = [
    { title: 'Cobertura principal', text: biggestCity ? `${biggestCity[0]} concentra ${biggestCity[1].length} bairros/localidades cadastrados.` : 'Cadastre as primeiras rotas para visualizar a cobertura.' },
    { title: 'Rotas distantes', text: `${farRoutes} destino(s) acima de 20 km ida. Avalie taxa mínima maior ou confirmação manual.` },
    { title: 'Rota mais próxima', text: closest ? `${closest.name}, ${closest.city}, com ${formatKm(closest.kmOneWay)} ida.` : 'Nenhuma rota cadastrada.' }
  ].map((item) => `<div class="route-insight-item"><strong>${esc(item.title)}</strong><p>${esc(item.text)}</p></div>`).join('');
}

function addOrUpdateRoute(route) {
  const id = route.id || slugify(`${route.city}-${route.name}`);
  const existingIndex = ADMIN.routes.findIndex((item) => slugify(`${item.city}-${item.name}`) === slugify(`${route.city}-${route.name}`) || String(item.id) === String(id));
  const normalized = {
    id,
    city: cleanValue(route.city, 'Outra região'),
    name: cleanValue(route.name, 'Novo destino'),
    kmOneWay: numberValue(route.kmOneWay, 0),
    note: cleanValue(route.note, ''),
    active: true
  };
  if (existingIndex >= 0) ADMIN.routes[existingIndex] = { ...ADMIN.routes[existingIndex], ...normalized };
  else ADMIN.routes.push(normalized);
}

async function saveRoutes() {
  try {
    const routes = activeRoutes().map((route) => ({
      id: route.id || slugify(`${route.city}-${route.name}`),
      city: cleanValue(route.city, 'Outra região'),
      name: cleanValue(route.name, 'Sem nome'),
      kmOneWay: numberValue(route.kmOneWay, 0),
      note: cleanValue(route.note, ''),
      active: true
    }));
    if (!routes.length) throw new Error('Cadastre ao menos uma rota.');
    await adminApi('admin_save_routes', { routes });
    alertBox('#routesAlert', 'ok', 'Rotas salvas no Google Sheets.');
    await loadDash();
  } catch (error) {
    alertBox('#routesAlert', 'err', error.message);
  }
}

function exportRoutesCsv() {
  const settings = routeSettings();
  const headers = ['Cidade', 'Bairro', 'Zona', 'KM ida', 'KM total', 'Litros', 'Custo combustível', 'Taxa sugerida', 'Observação'];
  const rows = activeRoutes().map((route) => {
    const result = calculateRoute(route, settings);
    return [route.city, route.name, result.zone, result.kmOneWay, result.kmTotal.toFixed(2), result.liters.toFixed(2), result.fuelCost.toFixed(2), result.suggestedFee.toFixed(2), route.note || ''];
  });
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(';')).join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ecotonel-rotas-combustivel.csv';
  link.click();
  URL.revokeObjectURL(url);
}

function copyRouteSummary() {
  const route = selectedRoute();
  if (!route) return;
  const settings = routeSettings();
  const tripMode = A$('#routeTripMode')?.value || 'round';
  const tripQty = Math.max(1, Math.floor(numberValue(A$('#routeTripQty')?.value, 1)));
  const result = calculateRoute(route, settings, { tripMode, tripQty });
  const text = `EcoTonel - Rota operacional\nDestino: ${route.name}, ${route.city}\nTipo: ${tripMode === 'oneway' ? 'somente ida' : 'ida e volta'} · Viagens: ${tripQty}\nKM total: ${formatKm(result.kmTotal)}\nGasolina: ${formatLiters(result.liters)}\nCusto combustível: ${formatCurrency(result.fuelCost)}\nTaxa sugerida: ${formatCurrency(result.suggestedFee)}`;
  navigator.clipboard?.writeText(text).then(() => {
    setText('#routeFeedback', 'Resumo copiado para a área de transferência.');
  }).catch(() => {
    setText('#routeFeedback', text);
  });
}

function collectByAttr(attr, arr) {
  A$$(`[data-${attr}]`).forEach((input) => {
    const index = Number(input.dataset.i);
    const key = input.dataset[attr];
    if (!arr[index]) arr[index] = {};
    arr[index][key] = input.value;
  });
  return arr;
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
}

function toBullets(value) {
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return String(value || '').split('\n').filter(Boolean);
  }
}

function brDate(value) {
  return value ? new Date(value + 'T00:00:00').toLocaleDateString('pt-BR') : '';
}

function setValue(selector, value) {
  const input = A$(selector);
  if (input) input.value = value ?? '';
}

function setText(selector, value) {
  const element = A$(selector);
  if (element) element.textContent = value ?? '';
}

function cleanValue(value, fallback = '') {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim();
  return text || fallback;
}

function numberValue(value, fallback = 0) {
  const number = Number(String(value ?? '').replace(',', '.'));
  return Number.isFinite(number) ? number : fallback;
}

function unique(values) {
  return [...new Set(values.map((value) => cleanValue(value)).filter(Boolean))];
}

function slugify(value) {
  return cleanValue(value, 'rota')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '') || ('rota_' + Date.now());
}

function routeZone(kmOneWay) {
  const km = numberValue(kmOneWay, 0);
  if (km <= 8) return 'Próximo';
  if (km <= 20) return 'Médio';
  return 'Distante';
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatKm(value) {
  return `${Number(value || 0).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} km`;
}

function formatLiters(value) {
  return `${Number(value || 0).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} L`;
}

function csvCell(value) {
  const text = String(value ?? '').replace(/"/g, '""');
  return `"${text}"`;
}


window.addEventListener('error', (event) => {
  const onAdminPage = Boolean(A$('#adminLoginForm') || A$('#adminDashboard'));
  if (onAdminPage) {
    showLogin();
    alertBox('#loginAlert', 'err', 'Erro de carregamento do painel: ' + (event.message || 'verifique os arquivos enviados.'));
  }
});

document.addEventListener('DOMContentLoaded', () => {
  clearAlert('#loginAlert');

  A$('#adminLoginForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const passwordInput = A$('#adminPassword');
    const submitButton = event.currentTarget.querySelector('[type="submit"]');
    const password = String(passwordInput?.value || '').trim();

    if (!password) {
      alertBox('#loginAlert', 'err', 'Informe a senha do painel administrativo.');
      passwordInput?.focus();
      return;
    }

    try {
      if (submitButton) submitButton.disabled = true;
      alertBox('#loginAlert', 'ok', 'Validando senha e carregando o painel...');
      const data = await adminApi('admin_login', { password });
      if (!data || !data.adminToken) throw new Error('Login não retornou token administrativo. Reimplante o Apps Script e tente novamente.');
      setAdminToken(data.adminToken);
      clearAlert('#loginAlert');
      showDash();
      await loadDash();
    } catch (error) {
      clearAdminToken();
      showLogin();
      alertBox('#loginAlert', 'err', error.message || 'Não foi possível acessar o painel.');
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });

  A$('#logoutBtn')?.addEventListener('click', async () => {
    try { await adminApi('admin_logout', {}); } catch (error) {}
    clearAdminToken();
    showLogin();
  });

  A$$('.admin-tabs button').forEach((button) => {
    button.onclick = () => {
      A$$('.admin-tabs button').forEach((item) => item.classList.remove('active'));
      A$$('.admin-tab').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      A$('#tab-' + button.dataset.tab)?.classList.add('active');
      if (button.dataset.tab === 'routes') renderRoutesPanel();
    };
  });

  A$('#settingsForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = {
      businessName: A$('#setBusinessName').value,
      whatsapp: A$('#setWhatsapp').value,
      email: A$('#setEmail').value,
      city: A$('#setCity').value,
      dailyCapacity: A$('#setDailyCapacity').value,
      minAdvanceDays: A$('#setMinAdvance').value,
      maxAdvanceDays: A$('#setMaxAdvance').value,
      dumpsterReferencePrice: A$('#setDumpster').value,
      emergencyFee: A$('#setEmergencyFee').value,
      extraDayFee: A$('#setExtraDayFee').value,
      serviceAreas: A$('#setServiceAreas').value,
      newPassword: A$('#setNewPassword').value
    };
    try {
      await adminApi('admin_save_settings', data);
      alertBox('#settingsAlert', 'ok', 'Configurações salvas.');
      A$('#setNewPassword').value = '';
      await loadDash();
    } catch (error) {
      alertBox('#settingsAlert', 'err', error.message);
    }
  });

  A$('#addPackageBtn')?.addEventListener('click', () => {
    ADMIN.packages.push({ qty: 1, title: 'Novo pacote', price: 0, ribbon: 'Pacote', description: '', bullets: [] });
    renderPackages();
  });

  A$('#savePackagesBtn')?.addEventListener('click', async () => {
    const packages = collectByAttr('pkg', []).map((pkg) => ({
      ...pkg,
      bullets: String(pkg.bullets || '').split('\n').filter(Boolean)
    }));
    try {
      await adminApi('admin_save_packages', { packages });
      alertBox('#packagesAlert', 'ok', 'Pacotes salvos.');
      await loadDash();
    } catch (error) {
      alertBox('#packagesAlert', 'err', error.message);
    }
  });

  A$('#addWasteBtn')?.addEventListener('click', () => {
    ADMIN.wasteTypes.push({ slug: 'novo_material', label: 'Novo material', pricePerUnit: 80, qtyBaixa: 1, qtyMedia: 2, qtyAlta: 3, note: '' });
    renderWaste();
  });

  A$('#saveWasteBtn')?.addEventListener('click', async () => {
    const wasteTypes = collectByAttr('waste', []);
    try {
      await adminApi('admin_save_waste_types', { wasteTypes });
      alertBox('#wasteAlert', 'ok', 'Materiais salvos.');
      await loadDash();
    } catch (error) {
      alertBox('#wasteAlert', 'err', error.message);
    }
  });

  A$('#refreshReservationsBtn')?.addEventListener('click', () => {
    loadDash().catch((error) => alertBox('#reservationsAlert', 'err', error.message));
  });

  A$('#routeCitySelect')?.addEventListener('change', () => {
    populateRouteSelectors();
    updateRouteCalculator();
  });
  A$('#routeNeighborhoodSelect')?.addEventListener('change', updateRouteCalculator);
  A$('#routeTripMode')?.addEventListener('change', () => {
    ADMIN.routeSettings.defaultTripMode = A$('#routeTripMode').value;
    updateRouteCalculator();
  });
  A$('#routeTripQty')?.addEventListener('input', () => {
    ADMIN.routeSettings.defaultTripQty = Math.max(1, Math.floor(numberValue(A$('#routeTripQty').value, 1)));
    updateRouteCalculator();
  });
  A$('#routeSearchInput')?.addEventListener('input', renderRoutesTable);
  A$('#routeSortSelect')?.addEventListener('change', renderRoutesTable);
  A$('#copyRouteSummaryBtn')?.addEventListener('click', copyRouteSummary);
  A$('#exportRoutesBtn')?.addEventListener('click', exportRoutesCsv);
  A$('#saveRoutesBtn')?.addEventListener('click', saveRoutes);
  A$('#refreshRoutesBtn')?.addEventListener('click', () => {
    loadDash().catch((error) => alertBox('#routesAlert', 'err', error.message));
  });

  A$('#routeSettingsForm')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      const routeSettingsPayload = collectRouteSettingsForm();
      await adminApi('admin_save_route_settings', { routeSettings: routeSettingsPayload });
      ADMIN.routeSettings = routeSettingsPayload;
      alertBox('#routeSettingsAlert', 'ok', 'Parâmetros salvos no Google Sheets.');
      renderRoutesPanel();
    } catch (error) {
      alertBox('#routeSettingsAlert', 'err', error.message);
    }
  });

  A$('#addRouteForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearAlert('#routesAlert');
    const city = cleanValue(A$('#routeNewCityInput')?.value, 'Outra região');
    const name = cleanValue(A$('#routeNewNameInput')?.value, '');
    const kmOneWay = numberValue(A$('#routeNewDistanceInput')?.value, NaN);
    const note = cleanValue(A$('#routeNewNoteInput')?.value, '');
    if (!name) {
      alertBox('#routesAlert', 'err', 'Informe o bairro ou destino.');
      return;
    }
    if (!Number.isFinite(kmOneWay) || kmOneWay < 0) {
      alertBox('#routesAlert', 'err', 'Informe o KM somente ida corretamente.');
      return;
    }
    addOrUpdateRoute({ city, name, kmOneWay, note });
    A$('#routeNewNameInput').value = '';
    A$('#routeNewDistanceInput').value = '';
    A$('#routeNewNoteInput').value = '';
    populateRouteSelectors();
    renderRoutesTable();
    renderRouteStats();
    renderRouteInsights();
    updateRouteCalculator();
    alertBox('#routesAlert', 'ok', 'Rota adicionada na tela. Clique em “Salvar alterações de rotas” para gravar no Google Sheets.');
  });

  check();
});

})();

```


## app-config.js

```javascript
'use strict';
window.ECOTONEL_CONFIG = {
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbwWy2ilM229iAz9IOn5IlNt9GfG9Hyufi50MyIOkBPixi5XVAIeI2aO8E3WD7lZk5JbUQ/exec',
  DEPLOYMENT_ID: 'AKfycbwWy2ilM229iAz9IOn5IlNt9GfG9Hyufi50MyIOkBPixi5XVAIeI2aO8E3WD7lZk5JbUQ',
  SITE_TOKEN: 'ECOTONEL_PUBLIC_2026',
  ENABLE_LOCAL_FALLBACK: false,
  REQUEST_TIMEOUT_MS: 25000
};

```


## apps-script/Code.gs

```javascript
const ECOTONEL = {
  SITE_TOKEN: 'ECOTONEL_PUBLIC_2026',
  ADMIN_PASSWORD_DEFAULT: 'EcoTonel2025!',
  ADMIN_TOKEN_TTL_SECONDS: 21600,
  SHEETS: {
    SETTINGS: 'settings', PACKAGES: 'packages', WASTE_TYPES: 'waste_types', RESERVATIONS: 'reservations', ROUTE_SETTINGS: 'route_settings', ROUTES: 'routes', LOGS: 'logs'
  }
};

function doGet(e) {
  try {
    ensureDatabase();
    const request = parseGetRequest(e);
    if (!request.action) return outputForGet(e, { success: true, message: 'EcoTonel Apps Script ativo.' });
    verifySiteToken(request.siteToken);
    return outputForGet(e, handleAction(request));
  } catch (err) {
    return outputForGet(e, { success: false, message: err.message || 'Erro interno.' });
  }
}

function doPost(e) {
  try {
    ensureDatabase();
    const request = parseRequest(e);
    verifySiteToken(request.siteToken);
    return jsonOut(handleAction(request));
  } catch (err) {
    return jsonOut({ success: false, message: err.message || 'Erro interno.' });
  }
}

function handleAction(request) {
  const action = String(request.action || '').trim();
  const payload = request.payload || {};
  switch (action) {
    case 'bootstrap': return handleBootstrap();
    case 'availability': return handleAvailability(payload);
    case 'reserve': return handleReserve(payload);
    case 'admin_login': return handleAdminLogin(payload);
    case 'admin_status': return handleAdminStatus(request);
    case 'admin_logout': return handleAdminLogout(request);
    case 'admin_dashboard': requireAdmin(request); return handleAdminDashboard();
    case 'admin_save_settings': requireAdmin(request); return handleSaveSettings(payload);
    case 'admin_save_packages': requireAdmin(request); return handleSavePackages(payload);
    case 'admin_save_waste_types': requireAdmin(request); return handleSaveWasteTypes(payload);
    case 'admin_update_reservation': requireAdmin(request); return handleUpdateReservation(payload);
    case 'admin_save_route_settings': requireAdmin(request); return handleSaveRouteSettings(payload);
    case 'admin_save_routes': requireAdmin(request); return handleSaveRoutes(payload);
    default: throw new Error('Ação inválida.');
  }
}

function parseGetRequest(e) {
  const p = e && e.parameter ? e.parameter : {};
  if (p.request) {
    try { return JSON.parse(p.request); } catch (err) { throw new Error('JSON inválido.'); }
  }
  let payload = {};
  if (p.payload) {
    try { payload = JSON.parse(p.payload); } catch (err) { payload = {}; }
  }
  return { action: p.action || '', siteToken: p.siteToken || '', adminToken: p.adminToken || '', payload: payload };
}

function outputForGet(e, obj) {
  const callback = e && e.parameter ? String(e.parameter.callback || '').trim() : '';
  if (callback && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + '(' + JSON.stringify(obj) + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return jsonOut(obj);
}

function parseRequest(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  try { return JSON.parse(e.postData.contents); } catch (err) { throw new Error('JSON inválido.'); }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function verifySiteToken(token) {
  if (String(token || '') !== ECOTONEL.SITE_TOKEN) throw new Error('Token público inválido.');
}

function ss() { return SpreadsheetApp.getActiveSpreadsheet(); }
function sheet(name) { const sh = ss().getSheetByName(name); if (!sh) throw new Error('Aba não encontrada: ' + name); return sh; }
function props() { return PropertiesService.getScriptProperties(); }
function nowIso() { return new Date().toISOString(); }
function clean(v, max) { let s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); if (max && s.length > max) s = s.slice(0, max); return s; }
function digits(v) { return String(v || '').replace(/\D/g, ''); }
function number(v, fallback) { const n = Number(v); return Number.isFinite(n) ? n : fallback; }
function boolActiveStatus(status) { return !['cancelled', 'canceled'].includes(String(status || '').toLowerCase()); }

function ensureDatabase() {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const db = ss();
    const needed = ECOTONEL.SHEETS;
    Object.keys(needed).forEach(k => { if (!db.getSheetByName(needed[k])) db.insertSheet(needed[k]); });
    setupHeaders(needed.SETTINGS, ['key', 'value', 'updatedAt']);
    setupHeaders(needed.PACKAGES, ['id', 'qty', 'ribbon', 'title', 'price', 'description', 'bullets', 'active', 'updatedAt']);
    setupHeaders(needed.WASTE_TYPES, ['slug', 'label', 'pricePerUnit', 'qtyBaixa', 'qtyMedia', 'qtyAlta', 'note', 'active', 'updatedAt']);
    setupHeaders(needed.RESERVATIONS, ['id', 'code', 'createdAt', 'reservationDate', 'customerName', 'whatsapp', 'email', 'cep', 'address', 'number', 'complement', 'district', 'city', 'referencePoint', 'floorInfo', 'hasElevator', 'barrelsQty', 'serviceType', 'extraDays', 'cartNeeded', 'wasteType', 'materialDescription', 'notes', 'estimatedValue', 'status', 'updatedAt']);
    setupHeaders(needed.ROUTE_SETTINGS, ['key', 'value', 'updatedAt']);
    setupHeaders(needed.ROUTES, ['id', 'city', 'name', 'kmOneWay', 'note', 'active', 'updatedAt']);
    setupHeaders(needed.LOGS, ['createdAt', 'type', 'message', 'data']);
    seedDefaults();
  } finally { lock.releaseLock(); }
}

function setupHeaders(name, headers) {
  const sh = sheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(headers);
  const current = sh.getRange(1, 1, 1, Math.max(headers.length, sh.getLastColumn())).getValues()[0];
  let changed = false;
  headers.forEach((h, i) => { if (current[i] !== h) changed = true; });
  if (changed) sh.getRange(1, 1, 1, headers.length).setValues([headers]);
}

function seedDefaults() {
  const s = readSettings();
  const defaults = defaultSettings();
  Object.keys(defaults).forEach(k => { if (s[k] == null || s[k] === '') upsertSetting(k, defaults[k]); });
  if (readPackages().length === 0) savePackageRows(defaultPackages());
  if (readWasteTypes().length === 0) saveWasteRows(defaultWasteTypes());
  const routeRows = readTable(ECOTONEL.SHEETS.ROUTE_SETTINGS);
  const routeExisting = {};
  routeRows.forEach(r => routeExisting[r.key] = r.value);
  const rds = defaultRouteSettings();
  Object.keys(rds).forEach(k => { if (routeExisting[k] == null || routeExisting[k] === '') upsertRouteSetting(k, rds[k]); });
  if (readRoutes().length === 0) saveRouteRows(defaultRoutes());
  if (!props().getProperty('ADMIN_PASSWORD_HASH')) props().setProperty('ADMIN_PASSWORD_HASH', hashPassword(ECOTONEL.ADMIN_PASSWORD_DEFAULT));
}

function defaultSettings() {
  return { businessName: 'EcoTonel', whatsapp: '5547997241551', email: 'contato@ecotonel.com.br', city: 'Balneário Camboriú/SC', dailyCapacity: 10, minAdvanceDays: 1, maxAdvanceDays: 120, emergencyFee: 70, extraDayFee: 15, dumpsterReferencePrice: 320, regionFees: JSON.stringify({ urbana: 0, metropolitana: 25, rural: 45 }), serviceAreas: 'Balneário Camboriú, Camboriú, Itajaí, Itapema e região sob consulta.' };
}
function defaultPackages() { return [{ id:'pkg_1', qty:1, ribbon:'Entrada', title:'1 tonel', price:80, description:'Ideal para pequenos reparos e limpeza leve.', bullets:['1 unidade de 200L','Retirada agendada','Atendimento regional'], active:true },{ id:'pkg_2', qty:2, ribbon:'Mais procurado', title:'2 tonéis', price:150, description:'Melhor custo para reforma pequena.', bullets:['2 unidades de 200L','Melhor custo-benefício','Ideal para banheiro e cozinha'], active:true },{ id:'pkg_3', qty:3, ribbon:'Obra em andamento', title:'3 tonéis', price:210, description:'Para equipes, pedreiros e recorrência.', bullets:['3 unidades de 200L','Mais capacidade','Condição sob consulta'], active:true }]; }
function defaultWasteTypes() { return [{ slug:'entulho_misto', label:'Entulho misto leve', pricePerUnit:80, qtyBaixa:1, qtyMedia:2, qtyAlta:3, note:'Mistura comum de obra leve.', active:true },{ slug:'piso_revestimento', label:'Piso e revestimento', pricePerUnit:85, qtyBaixa:1, qtyMedia:2, qtyAlta:3, note:'Peso maior. Confirmar acesso.', active:true },{ slug:'terra_areia', label:'Terra / areia ensacada', pricePerUnit:95, qtyBaixa:1, qtyMedia:2, qtyAlta:4, note:'Material pesado. Confirmar logística.', active:true },{ slug:'gesso_madeira', label:'Gesso / madeira / drywall', pricePerUnit:88, qtyBaixa:1, qtyMedia:2, qtyAlta:3, note:'Informar segregação.', active:true }]; }

function defaultRouteSettings() { return { origin: 'Rua São Pedro, São Francisco de Assis, Camboriú - SC, 88340-608', consumptionKmL: 8.5, fuelPrice: 6.20, marginPercent: 15, minFee: 25, defaultTripMode: 'round', defaultTripQty: 1 }; }
function defaultRoutes() { return [
  { id:'camboriu_sao_francisco', city:'Camboriú', name:'São Francisco de Assis', kmOneWay:0.8, note:'Ponto de partida / entorno do CEP 88340-608', active:true },
  { id:'camboriu_areias', city:'Camboriú', name:'Areias', kmOneWay:2.2, note:'Base próxima', active:true },
  { id:'camboriu_centro', city:'Camboriú', name:'Centro', kmOneWay:3.4, note:'Acesso urbano', active:true },
  { id:'camboriu_lidia_duarte', city:'Camboriú', name:'Lídia Duarte', kmOneWay:4.0, note:'Acesso urbano', active:true },
  { id:'camboriu_cedro', city:'Camboriú', name:'Cedro', kmOneWay:4.7, note:'Ajustar conforme rua', active:true },
  { id:'camboriu_monte_alegre', city:'Camboriú', name:'Monte Alegre', kmOneWay:5.3, note:'Distrito / região de Monte Alegre', active:true },
  { id:'camboriu_tabuleiro', city:'Camboriú', name:'Tabuleiro', kmOneWay:5.8, note:'Monte Alegre', active:true },
  { id:'camboriu_varzea_ranchinho', city:'Camboriú', name:'Várzea do Ranchinho', kmOneWay:6.6, note:'Divisa / região norte', active:true },
  { id:'camboriu_santa_regina', city:'Camboriú', name:'Santa Regina', kmOneWay:7.4, note:'Ajustar rota conforme acesso', active:true },
  { id:'camboriu_rio_pequeno', city:'Camboriú', name:'Rio Pequeno', kmOneWay:8.3, note:'Rota com variação por estrada', active:true },
  { id:'bc_municipios', city:'Balneário Camboriú', name:'Dos Municípios', kmOneWay:5.0, note:'Entrada por Camboriú / BC', active:true },
  { id:'bc_vila_real', city:'Balneário Camboriú', name:'Vila Real', kmOneWay:5.6, note:'Região próxima a Camboriú', active:true },
  { id:'bc_jardim_iate', city:'Balneário Camboriú', name:'Jardim Iate Clube', kmOneWay:6.0, note:'Próximo à Barra', active:true },
  { id:'bc_estados', city:'Balneário Camboriú', name:'Dos Estados', kmOneWay:7.0, note:'Região central', active:true },
  { id:'bc_barra', city:'Balneário Camboriú', name:'Da Barra', kmOneWay:7.2, note:'Bairro da Barra', active:true },
  { id:'bc_sao_judas', city:'Balneário Camboriú', name:'São Judas Tadeu', kmOneWay:7.6, note:'Região sul / Barra', active:true },
  { id:'bc_nova_esperanca', city:'Balneário Camboriú', name:'Nova Esperança', kmOneWay:7.8, note:'Região sul', active:true },
  { id:'bc_centro', city:'Balneário Camboriú', name:'Centro', kmOneWay:8.2, note:'Praia Central / área central', active:true },
  { id:'bc_nacoes', city:'Balneário Camboriú', name:'Das Nações', kmOneWay:8.7, note:'Região norte-central', active:true },
  { id:'bc_pioneiros', city:'Balneário Camboriú', name:'Dos Pioneiros', kmOneWay:9.5, note:'Orla norte', active:true },
  { id:'bc_aririba', city:'Balneário Camboriú', name:'Ariribá', kmOneWay:10.6, note:'Região norte', active:true },
  { id:'bc_praia_amores', city:'Balneário Camboriú', name:'Praia dos Amores', kmOneWay:12.2, note:'Divisa com Itajaí', active:true },
  { id:'bc_varzea_ranchinho', city:'Balneário Camboriú', name:'Várzea do Ranchinho', kmOneWay:12.9, note:'Extremo norte / divisa', active:true },
  { id:'bc_regiao_praias', city:'Balneário Camboriú', name:'Região das Praias', kmOneWay:14.8, note:'Base média para Interpraias', active:true },
  { id:'bc_laranjeiras', city:'Balneário Camboriú', name:'Praia de Laranjeiras', kmOneWay:11.8, note:'Sub-região turística', active:true },
  { id:'bc_taquaras', city:'Balneário Camboriú', name:'Taquaras', kmOneWay:15.2, note:'Sub-região da Região das Praias', active:true },
  { id:'bc_estaleiro', city:'Balneário Camboriú', name:'Estaleiro', kmOneWay:17.8, note:'Sub-região da Região das Praias', active:true },
  { id:'bc_estaleirinho', city:'Balneário Camboriú', name:'Estaleirinho', kmOneWay:19.5, note:'Sub-região da Região das Praias', active:true },
  { id:'itajai_praia_brava', city:'Itajaí', name:'Praia Brava', kmOneWay:15.8, note:'Região estratégica próxima a BC', active:true },
  { id:'itajai_ressacada', city:'Itajaí', name:'Ressacada', kmOneWay:20.8, note:'Entrada sul de Itajaí', active:true },
  { id:'itajai_fazendinha', city:'Itajaí', name:'Fazendinha', kmOneWay:21.6, note:'Região urbana', active:true },
  { id:'itajai_fazenda', city:'Itajaí', name:'Fazenda', kmOneWay:22.5, note:'Próximo ao centro / litoral', active:true },
  { id:'itajai_sao_judas', city:'Itajaí', name:'São Judas', kmOneWay:23.0, note:'Região urbana', active:true },
  { id:'itajai_vila_operaria', city:'Itajaí', name:'Vila Operária', kmOneWay:24.0, note:'Região central', active:true },
  { id:'itajai_dom_bosco', city:'Itajaí', name:'Dom Bosco', kmOneWay:24.3, note:'Região urbana', active:true },
  { id:'itajai_centro', city:'Itajaí', name:'Centro', kmOneWay:25.0, note:'Centro de Itajaí', active:true },
  { id:'itajai_cabecudas', city:'Itajaí', name:'Cabeçudas', kmOneWay:25.8, note:'Litoral / acesso específico', active:true },
  { id:'itajai_marui', city:'Itajaí', name:'Marui', kmOneWay:26.0, note:'Ajustar conforme rota', active:true },
  { id:'itajai_sao_vicente', city:'Itajaí', name:'São Vicente', kmOneWay:26.2, note:'Região urbana', active:true },
  { id:'itajai_cidade_nova', city:'Itajaí', name:'Cidade Nova', kmOneWay:27.0, note:'Região urbana', active:true },
  { id:'itajai_sao_joao', city:'Itajaí', name:'São João', kmOneWay:27.4, note:'Região urbana', active:true },
  { id:'itajai_barra_rio', city:'Itajaí', name:'Barra do Rio', kmOneWay:28.3, note:'Região portuária', active:true },
  { id:'itajai_baia', city:'Itajaí', name:'Baia', kmOneWay:28.7, note:'Localidade / bairro', active:true },
  { id:'itajai_murta', city:'Itajaí', name:'Murta', kmOneWay:29.0, note:'Região oeste / acesso variável', active:true },
  { id:'itajai_canhanduba', city:'Itajaí', name:'Canhanduba', kmOneWay:29.4, note:'Acesso por interior', active:true },
  { id:'itajai_carvalho', city:'Itajaí', name:'Carvalho', kmOneWay:30.0, note:'Ajustar conforme rua', active:true },
  { id:'itajai_cordeiros', city:'Itajaí', name:'Cordeiros', kmOneWay:30.5, note:'Região com muitas ruas / validar destino', active:true },
  { id:'itajai_espinheiros', city:'Itajaí', name:'Espinheiros', kmOneWay:32.2, note:'Região norte/oeste', active:true },
  { id:'itajai_arraial_cunhas', city:'Itajaí', name:'Arraial dos Cunhas', kmOneWay:33.0, note:'Localidade', active:true },
  { id:'itajai_sao_roque', city:'Itajaí', name:'São Roque', kmOneWay:34.0, note:'Localidade / bairro', active:true },
  { id:'itajai_salseiros', city:'Itajaí', name:'Salseiros', kmOneWay:34.5, note:'Região BR / logística', active:true },
  { id:'itajai_itaipava', city:'Itajaí', name:'Itaipava', kmOneWay:35.2, note:'Região interior / industrial', active:true },
  { id:'itajai_paciencia', city:'Itajaí', name:'Paciência', kmOneWay:36.0, note:'Localidade', active:true },
  { id:'itajai_campeche', city:'Itajaí', name:'Campeche', kmOneWay:37.0, note:'Localidade', active:true },
  { id:'itajai_brilhante_i', city:'Itajaí', name:'Brilhante I', kmOneWay:38.0, note:'Localidade', active:true },
  { id:'itajai_brilhante_ii', city:'Itajaí', name:'Brilhante II', kmOneWay:39.0, note:'Localidade', active:true },
  { id:'itajai_rio_meio', city:'Itajaí', name:'Rio do Meio', kmOneWay:39.4, note:'Localidade', active:true },
  { id:'itajai_limoeiro', city:'Itajaí', name:'Limoeiro', kmOneWay:40.0, note:'Localidade', active:true },
  { id:'itajai_km12', city:'Itajaí', name:'Quilômetro 12', kmOneWay:42.0, note:'Povoado / localidade', active:true },
  { id:'itajai_area_rural', city:'Itajaí', name:'Área Rural de Itajaí', kmOneWay:45.0, note:'Usar como base inicial; confirmar endereço exato', active:true },
  { id:'itajai_balneario_santa_clara', city:'Itajaí', name:'Balneário Santa Clara', kmOneWay:24.8, note:'Bairro/localidade da base postal', active:true }
]; }


function readTable(name) {
  const sh = sheet(name); const values = sh.getDataRange().getValues(); if (values.length < 2) return [];
  const headers = values[0].map(String);
  return values.slice(1).filter(r => r.some(c => c !== '')).map(r => headers.reduce((o, h, i) => (o[h] = r[i], o), {}));
}
function writeTable(name, headers, rows) { const sh = sheet(name); sh.clearContents(); sh.getRange(1,1,1,headers.length).setValues([headers]); if(rows.length) sh.getRange(2,1,rows.length,headers.length).setValues(rows); }
function readSettings() { const out = {}; readTable(ECOTONEL.SHEETS.SETTINGS).forEach(r => { let v = r.value; if (['dailyCapacity','minAdvanceDays','maxAdvanceDays','emergencyFee','extraDayFee','dumpsterReferencePrice'].includes(r.key)) v = number(v, 0); if (r.key === 'regionFees') { try { v = JSON.parse(v); } catch(e) { v = { urbana:0, metropolitana:25, rural:45 }; } } out[r.key] = v; }); return out; }
function readRouteSettings() { const out = {}; readTable(ECOTONEL.SHEETS.ROUTE_SETTINGS).forEach(r => { let v = r.value; if (['consumptionKmL','fuelPrice','marginPercent','minFee','defaultTripQty'].includes(r.key)) v = number(v, 0); out[r.key] = v; }); return Object.assign(defaultRouteSettings(), out); }
function upsertSetting(key, value) { const sh = sheet(ECOTONEL.SHEETS.SETTINGS); const data = sh.getDataRange().getValues(); for (let i=1;i<data.length;i++) if (data[i][0] === key) { sh.getRange(i+1,2,1,2).setValues([[String(value), nowIso()]]); return; } sh.appendRow([key, String(value), nowIso()]); }
function upsertRouteSetting(key, value) { const sh = sheet(ECOTONEL.SHEETS.ROUTE_SETTINGS); const data = sh.getDataRange().getValues(); for (let i=1;i<data.length;i++) if (data[i][0] === key) { sh.getRange(i+1,2,1,2).setValues([[String(value), nowIso()]]); return; } sh.appendRow([key, String(value), nowIso()]); }
function readPackages() { return readTable(ECOTONEL.SHEETS.PACKAGES).filter(r => String(r.active) !== 'false').map(r => ({ id:r.id, qty:number(r.qty,1), ribbon:r.ribbon, title:r.title, price:number(r.price,0), description:r.description, bullets:parseBullets(r.bullets), active:true })); }
function readWasteTypes() { return readTable(ECOTONEL.SHEETS.WASTE_TYPES).filter(r => String(r.active) !== 'false').map(r => ({ slug:r.slug, label:r.label, pricePerUnit:number(r.pricePerUnit,80), qtyBaixa:number(r.qtyBaixa,1), qtyMedia:number(r.qtyMedia,2), qtyAlta:number(r.qtyAlta,3), note:r.note, active:true })); }
function readRoutes() { return readTable(ECOTONEL.SHEETS.ROUTES).filter(r => String(r.active) !== 'false').map(r => ({ id:r.id, city:r.city, name:r.name, kmOneWay:number(r.kmOneWay,0), note:r.note, active:true })); }
function parseBullets(v) { try { const a = JSON.parse(v); return Array.isArray(a) ? a : []; } catch(e) { return String(v || '').split('\n').filter(Boolean); } }
function savePackageRows(packages) { const headers = ['id','qty','ribbon','title','price','description','bullets','active','updatedAt']; const rows = packages.map((p,i)=>[p.id||('pkg_'+(i+1)), number(p.qty,1), clean(p.ribbon,50), clean(p.title,80), number(p.price,0), clean(p.description,300), JSON.stringify(Array.isArray(p.bullets)?p.bullets:parseBullets(p.bullets)), true, nowIso()]); writeTable(ECOTONEL.SHEETS.PACKAGES, headers, rows); }
function saveWasteRows(wasteTypes) { const headers = ['slug','label','pricePerUnit','qtyBaixa','qtyMedia','qtyAlta','note','active','updatedAt']; const rows = wasteTypes.map(w=>[slugify(w.slug||w.label), clean(w.label,100), number(w.pricePerUnit,80), number(w.qtyBaixa,1), number(w.qtyMedia,2), number(w.qtyAlta,3), clean(w.note,300), true, nowIso()]); writeTable(ECOTONEL.SHEETS.WASTE_TYPES, headers, rows); }
function saveRouteRows(routes) { const headers = ['id','city','name','kmOneWay','note','active','updatedAt']; const rows = routes.map(r=>[clean(r.id || slugify((r.city || '') + '-' + (r.name || '')), 120), clean(r.city,120), clean(r.name,160), number(r.kmOneWay,0), clean(r.note,400), true, nowIso()]); writeTable(ECOTONEL.SHEETS.ROUTES, headers, rows); }
function slugify(v) { return clean(v,80).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'') || ('item_' + Date.now()); }

function handleBootstrap() { return { success:true, settings: readSettings(), packages: readPackages(), wasteTypes: readWasteTypes() }; }
function handleAvailability(payload) { const month = clean(payload.month, 7); if (!/^\d{4}-\d{2}$/.test(month)) throw new Error('Mês inválido.'); return { success:true, days: buildAvailability(month) }; }
function buildAvailability(month) { const settings = readSettings(); const capacity = number(settings.dailyCapacity, 10); const days = {}; readTable(ECOTONEL.SHEETS.RESERVATIONS).forEach(r => { const d = String(r.reservationDate || ''); if (d.indexOf(month) !== 0 || !boolActiveStatus(r.status)) return; if (!days[d]) days[d] = { reserved:0, capacity, remaining:capacity, status:'free' }; days[d].reserved += number(r.barrelsQty,0); days[d].remaining = Math.max(0, capacity - days[d].reserved); days[d].status = days[d].remaining <= 0 ? 'full' : days[d].reserved > 0 ? 'partial' : 'free'; }); return days; }
function handleReserve(payload) { const lock = LockService.getScriptLock(); lock.waitLock(20000); try { if (clean(payload.website,100)) return { success:true, code:'ANTI-SPAM' }; const p = normalizeReservation(payload); validateReservation(p); const settings = readSettings(); validateDateRules(p.reservationDate, settings); const activeReserved = activeReservedForDate(p.reservationDate); const capacity = number(settings.dailyCapacity,10); if (activeReserved + p.barrelsQty > capacity) throw new Error('Essa data não possui disponibilidade suficiente para a quantidade solicitada.'); const id = Utilities.getUuid(); const code = 'ECO-' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss'); sheet(ECOTONEL.SHEETS.RESERVATIONS).appendRow([id, code, nowIso(), p.reservationDate, p.customerName, p.whatsapp, p.email, p.cep, p.address, p.number, p.complement, p.district, p.city, p.referencePoint, p.floorInfo, p.hasElevator, p.barrelsQty, p.serviceType, p.extraDays, p.cartNeeded, p.wasteType, p.materialDescription, p.notes, p.estimatedValue, 'pending', nowIso()]); log('reserve', 'Nova reserva registrada: ' + code, p); return { success:true, code }; } finally { lock.releaseLock(); } }
function normalizeReservation(x) { return { reservationDate: clean(x.reservationDate,10), customerName: clean(x.customerName || x.customer_name || x.nome || x.name,160), whatsapp: digits(x.whatsapp), email: clean(x.email,160), cep: clean(x.cep,20), address: clean(x.address,200), number: clean(x.number,30), complement: clean(x.complement,100), district: clean(x.district,100), city: clean(x.city,120), referencePoint: clean(x.referencePoint,160), floorInfo: clean(x.floorInfo,80), hasElevator: clean(x.hasElevator,20), barrelsQty: Math.max(1, Math.floor(number(x.barrelsQty,1))), serviceType: clean(x.serviceType,30), extraDays: Math.max(0, Math.floor(number(x.extraDays,0))), cartNeeded: clean(x.cartNeeded,20), wasteType: clean(x.wasteType,80), materialDescription: clean(x.materialDescription,500), notes: clean(x.notes,800), estimatedValue: number(x.estimatedValue,0) }; }
function validateReservation(p) { if (!/^\d{4}-\d{2}-\d{2}$/.test(p.reservationDate)) throw new Error('Selecione uma data válida no calendário.'); if (!p.customerName) throw new Error('Informe o nome do cliente.'); if (p.whatsapp.length < 10) throw new Error('Informe um WhatsApp válido.'); if (!p.address) throw new Error('Informe o endereço.'); if (!p.number) throw new Error('Informe o número.'); if (!p.district) throw new Error('Informe o bairro.'); if (p.barrelsQty < 1 || p.barrelsQty > 50) throw new Error('Quantidade de tonéis inválida.'); }
function validateDateRules(dateStr, settings) { const tz = Session.getScriptTimeZone(); const today = new Date(Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd') + 'T00:00:00'); const target = new Date(dateStr + 'T00:00:00'); const diff = Math.round((target - today) / 86400000); if (diff < number(settings.minAdvanceDays,1)) throw new Error('A data selecionada não respeita a antecedência mínima.'); if (diff > number(settings.maxAdvanceDays,120)) throw new Error('A data selecionada ultrapassa o limite máximo de agendamento.'); }
function activeReservedForDate(date) { return readTable(ECOTONEL.SHEETS.RESERVATIONS).filter(r => String(r.reservationDate) === date && boolActiveStatus(r.status)).reduce((sum,r)=>sum+number(r.barrelsQty,0),0); }

function handleAdminLogin(payload) { const pass = String(payload.password || ''); if (!pass) throw new Error('Informe a senha.'); if (hashPassword(pass) !== props().getProperty('ADMIN_PASSWORD_HASH')) throw new Error('Senha inválida.'); const token = Utilities.getUuid() + Utilities.getUuid(); props().setProperty('ADMIN_TOKEN_' + token, String(Date.now())); log('admin_login','Login no painel admin',{}); return { success:true, adminToken: token }; }
function handleAdminStatus(request) { return { success:true, logged: isAdminTokenValid(request.adminToken) }; }
function handleAdminLogout(request) { if (request.adminToken) props().deleteProperty('ADMIN_TOKEN_' + request.adminToken); return { success:true }; }
function requireAdmin(request) { if (!isAdminTokenValid(request.adminToken)) throw new Error('Acesso administrativo expirado ou inválido.'); }
function isAdminTokenValid(token) { if (!token) return false; const key = 'ADMIN_TOKEN_' + token; const started = Number(props().getProperty(key) || 0); if (!started) return false; if ((Date.now() - started) / 1000 > ECOTONEL.ADMIN_TOKEN_TTL_SECONDS) { props().deleteProperty(key); return false; } props().setProperty(key, String(Date.now())); return true; }
function hashPassword(password) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(password) + '|ECOTONEL_SALT_2026').map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }
function handleAdminDashboard() { return { success:true, settings: readSettings(), packages: readPackages(), wasteTypes: readWasteTypes(), reservations: readReservations(), routeSettings: readRouteSettings(), routes: readRoutes() }; }
function readReservations() { return readTable(ECOTONEL.SHEETS.RESERVATIONS).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))).slice(0,500); }
function handleSaveSettings(payload) { const allowed = ['businessName','whatsapp','email','city','dailyCapacity','minAdvanceDays','maxAdvanceDays','dumpsterReferencePrice','emergencyFee','extraDayFee','serviceAreas']; allowed.forEach(k => { if (payload[k] != null) upsertSetting(k, clean(payload[k], k === 'serviceAreas' ? 1000 : 200)); }); if (payload.newPassword) { const np = String(payload.newPassword); if (np.length < 8) throw new Error('A nova senha precisa ter pelo menos 8 caracteres.'); props().setProperty('ADMIN_PASSWORD_HASH', hashPassword(np)); } log('admin_settings','Configurações atualizadas',{}); return { success:true }; }
function handleSavePackages(payload) { const arr = Array.isArray(payload.packages) ? payload.packages : []; if (!arr.length) throw new Error('Informe ao menos um pacote.'); savePackageRows(arr); log('admin_packages','Pacotes atualizados',{}); return { success:true }; }
function handleSaveWasteTypes(payload) { const arr = Array.isArray(payload.wasteTypes) ? payload.wasteTypes : []; if (!arr.length) throw new Error('Informe ao menos um tipo de material.'); saveWasteRows(arr); log('admin_waste','Tipos de material atualizados',{}); return { success:true }; }
function handleSaveRouteSettings(payload) { const routeSettings = payload.routeSettings || {}; const allowed = ['origin','consumptionKmL','fuelPrice','marginPercent','minFee','defaultTripMode','defaultTripQty']; allowed.forEach(k => { if (routeSettings[k] != null) upsertRouteSetting(k, clean(routeSettings[k], k === 'origin' ? 500 : 80)); }); log('admin_route_settings','Parâmetros de rotas atualizados', routeSettings); return { success:true }; }
function handleSaveRoutes(payload) { const arr = Array.isArray(payload.routes) ? payload.routes : []; if (!arr.length) throw new Error('Informe ao menos uma rota.'); const normalized = arr.map(r => ({ id: clean(r.id || slugify((r.city || '') + '-' + (r.name || '')), 120), city: clean(r.city,120), name: clean(r.name,160), kmOneWay: Math.max(0, number(r.kmOneWay,0)), note: clean(r.note,400), active: true })).filter(r => r.city && r.name); if (!normalized.length) throw new Error('Informe cidade e bairro para as rotas.'); saveRouteRows(normalized); log('admin_routes','Rotas de combustível atualizadas', { total: normalized.length }); return { success:true, total: normalized.length }; }
function handleUpdateReservation(payload) { const id = clean(payload.id,80); const status = clean(payload.status,30); const allowed = ['pending','confirmed','completed','cancelled']; if (!id || allowed.indexOf(status) === -1) throw new Error('Status inválido.'); const sh = sheet(ECOTONEL.SHEETS.RESERVATIONS); const data = sh.getDataRange().getValues(); const headers = data[0]; const idCol = headers.indexOf('id') + 1; const stCol = headers.indexOf('status') + 1; const upCol = headers.indexOf('updatedAt') + 1; for (let i=1;i<data.length;i++) { if (String(data[i][idCol-1]) === id) { sh.getRange(i+1, stCol).setValue(status); sh.getRange(i+1, upCol).setValue(nowIso()); log('admin_reservation','Status da reserva atualizado', { id, status }); return { success:true }; } } throw new Error('Reserva não encontrada.'); }
function log(type, message, data) { sheet(ECOTONEL.SHEETS.LOGS).appendRow([nowIso(), type, message, JSON.stringify(data || {})]); }

```
