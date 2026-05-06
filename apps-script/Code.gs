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
