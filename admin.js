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
