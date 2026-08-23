/* ==========================================================
   RUMO shared UI helpers.
   Никакого fetch/AJAX — всё работает при открытии file://
   ========================================================== */

/* ---------- многоступенчатые попапы -----------
   Открыли модалку A -> из неё открыли модалку B (level2) ->
   закрыли B -> автоматически возвращаемся в A.
   Так реализуется "многоступенчатость" без единого SPA-роутера. */
const RumoStack = {
  stack: [],
  closingAll: false,

  open(id){
    const el = document.getElementById(id);
    if(!el) return;
    const current = this.stack[this.stack.length-1];
    if(current && current !== id){
      const curInst = bootstrap.Modal.getInstance(document.getElementById(current));
      if(curInst) curInst.hide();
    }
    if(this.stack[this.stack.length-1] !== id) this.stack.push(id);
    const modal = bootstrap.Modal.getOrCreateInstance(el);
    el.addEventListener('hidden.bs.modal', () => this._onHidden(id), { once:true });
    modal.show();
    document.body.classList.toggle('stacked', this.stack.length > 1);
  },

  _onHidden(id){
    const idx = this.stack.indexOf(id);
    if(idx !== -1) this.stack.splice(idx,1);
    if(this.closingAll) return;
    if(this.stack.length){
      const prevId = this.stack[this.stack.length-1];
      bootstrap.Modal.getOrCreateInstance(document.getElementById(prevId)).show();
    }
  },

  closeAll(){
    this.closingAll = true;
    [...this.stack].reverse().forEach(id=>{
      const inst = bootstrap.Modal.getInstance(document.getElementById(id));
      if(inst) inst.hide();
    });
    this.stack = [];
    setTimeout(()=>{ this.closingAll = false; }, 350);
  }
};

/* ---------- рендер-хелперы ---------- */
function rumoPlate(text, opts){
  opts = opts || {};
  const size = opts.size === 'lg' ? ' plate-lg' : '';
  const ghost = opts.ghost ? ' plate-ghost' : '';
  return `<span class="rumo-plate${size}${ghost}"><span class="flag">RUS</span><span class="num">${text}</span></span>`;
}

function rumoGauge(pct, size){
  size = size || 64;
  const r = 26, c = 2*Math.PI*r;
  const tone = pct >= 80 ? 'ok' : (pct >= 55 ? 'soon' : 'attention');
  const dash = (pct/100*c).toFixed(1);
  return `<div class="rumo-gauge" style="width:${size}px;height:${size}px">
    <svg viewBox="0 0 64 64">
      <circle class="track" cx="32" cy="32" r="${r}"></circle>
      <circle class="val tone-${tone}" cx="32" cy="32" r="${r}" stroke-dasharray="${dash} ${c.toFixed(1)}"></circle>
    </svg>
    <div class="pct">${pct}%</div>
  </div>`;
}

const STATUS_LABEL = { ok:'Норма', soon:'Рекомендуется', attention:'Требует внимания', info:'Информация' };
function rumoPill(status, textOverride){
  const label = textOverride || STATUS_LABEL[status] || status;
  return `<span class="rumo-pill bg-tone-${status} text-tone-${status}"><span class="dot"></span>${label}</span>`;
}

function rumoMoney(n){ return n.toLocaleString('ru-RU') + ' ₽'; }

/* мобильные часы в статус-баре телефона */
function rumoClock(){
  document.querySelectorAll('[data-rumo-clock]').forEach(el=>{
    const d = new Date();
    el.textContent = d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
  });
}
document.addEventListener('DOMContentLoaded', rumoClock);

/* открыть боковое меню CRM на мобильных */
function rumoToggleSidebar(){
  document.querySelector('.rumo-sidebar')?.classList.toggle('open');
}

/* ==========================================================
   CRM shell: сайдбар генерируется общей функцией, чтобы не
   копировать один и тот же большой блок в 9 файлов вручную.
   Каждая страница всё равно остаётся отдельным .html — просто
   его "рама" собирается одной JS-функцией при загрузке.
   ========================================================== */
const CRM_NAV = [
  { group:'Обзор', items:[
    { key:'dashboard', href:'dashboard.html', icon:'ti-layout-dashboard', label:'Сегодня' },
    { key:'workboard', href:'workboard.html', icon:'ti-clipboard-list', label:'Рабочий стол' }
  ]},
  { group:'База', items:[
    { key:'clients', href:'clients.html', icon:'ti-users', label:'Клиенты' },
    { key:'cars', href:'cars.html', icon:'ti-car', label:'Автомобили' },
    { key:'recommendations', href:'recommendations.html', icon:'ti-alert-triangle', label:'Рекомендации' },
    { key:'appointments', href:'appointments.html', icon:'ti-calendar', label:'Записи' }
  ]},
  { group:'Работа с клиентами', items:[
    { key:'communications', href:'communications.html', icon:'ti-message-2', label:'Коммуникации' },
    { key:'mailings', href:'mailings.html', icon:'ti-mail', label:'Рассылки' },
    { key:'analytics', href:'analytics.html', icon:'ti-chart-bar', label:'Аналитика' }
  ]},
  { group:'', items:[
    { key:'settings', href:'settings.html', icon:'ti-settings', label:'Настройки' }
  ]}
];

function renderCrmShell(activeKey, pageTitle, pageSubtitle){
  const mount = document.getElementById('crmShell');
  if(!mount) return;

  const navHtml = CRM_NAV.map(g => `
    ${g.group ? `<div class="navlabel">${g.group}</div>` : ''}
    ${g.items.map(it => `
      <a href="${it.href}" class="navlink ${it.key===activeKey?'active':''}">
        <i class="ti ${it.icon}"></i>${it.label}
      </a>`).join('')}
  `).join('');

  mount.innerHTML = `
    <div class="rumo-sidebar" id="rumoSidebar">
      <a href="../index.html" class="brand">
        <div class="mark">R</div>
        <div><div>Rumo CRM</div><small>Автоцентр · Омск</small></div>
      </a>
      <nav>${navHtml}</nav>
      <div class="sidebar-foot">Петров И.И. · Мастер-консультант</div>
    </div>
    <div class="rumo-main">
      <div class="rumo-topbar">
        <button class="btn btn-icon d-lg-none" onclick="rumoToggleSidebar()"><i class="ti ti-menu-2"></i></button>
        <div class="flex-fill">
          <div class="rumo-display fw-semibold" style="font-size:19px;">${pageTitle}</div>
          ${pageSubtitle ? `<div class="text-secondary" style="font-size:12.5px;">${pageSubtitle}</div>` : ''}
        </div>
        <div class="input-icon" style="max-width:240px;">
          <input type="text" class="form-control form-control-sm" placeholder="Поиск клиента, авто, заказа…">
          <span class="input-icon-addon"><i class="ti ti-search"></i></span>
        </div>
      </div>
      <div class="rumo-content" id="crmContent"></div>
    </div>`;
}

/* ---------- карточка клиента: попап 2–3 уровня, общий для всех CRM-страниц ---------- */
function mountClientProfileModal(){
  if(document.getElementById('modalClient')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
  <div class="modal rumo-modal fade" id="modalClient" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <div>
            <div class="modal-trail"><span>Клиенты</span><span class="sep">/</span><span id="mcCrumb">—</span></div>
            <h4 class="modal-title mb-0" id="mcTitle">—</h4>
          </div>
          <button class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <div class="row g-2 mb-3" id="mcMeta" style="font-size:13px;"></div>
          <ul class="nav nav-pills mb-3" style="gap:6px;">
            <li class="nav-item"><button class="nav-link active" data-bs-toggle="pill" data-bs-target="#mcCars">Авто</button></li>
            <li class="nav-item"><button class="nav-link" data-bs-toggle="pill" data-bs-target="#mcHistory">История</button></li>
            <li class="nav-item"><button class="nav-link" data-bs-toggle="pill" data-bs-target="#mcRecs">Рекомендации</button></li>
            <li class="nav-item"><button class="nav-link" data-bs-toggle="pill" data-bs-target="#mcComm">Коммуникации</button></li>
          </ul>
          <div class="tab-content">
            <div class="tab-pane fade show active" id="mcCars"></div>
            <div class="tab-pane fade" id="mcHistory"></div>
            <div class="tab-pane fade" id="mcRecs"></div>
            <div class="tab-pane fade" id="mcComm"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="modal rumo-modal fade" id="modalClientOrder" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <div>
            <div class="modal-trail"><span>Клиенты</span><span class="sep">/</span><span id="ocCrumb">—</span><span class="sep">/</span><span>Заказ-наряд</span></div>
            <h4 class="modal-title mb-0" id="ocTitle">—</h4>
          </div>
          <button class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <div class="d-flex justify-content-between text-secondary mb-3" style="font-size:13px;">
            <span id="ocMileage"></span><span id="ocOrder"></span>
          </div>
          <div class="fw-semibold mb-2" style="font-size:13px;">Работы</div>
          <div id="ocWorks" class="mb-3"></div>
          <div class="d-flex justify-content-between border-top pt-2">
            <span class="fw-semibold">Итого</span><span class="fw-semibold" id="ocTotal"></span>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-link text-secondary" onclick="bootstrap.Modal.getInstance(document.getElementById('modalClientOrder')).hide()"><i class="ti ti-arrow-left"></i> назад к клиенту</button>
        </div>
      </div>
    </div>
  </div>`;
  document.body.appendChild(wrap);
}

function openClientProfile(userId){
  mountClientProfileModal();
  const u = RUMO_DATA.users[userId];
  document.getElementById('mcTitle').textContent = u.name;
  document.getElementById('mcCrumb').textContent = u.name;
  document.getElementById('mcMeta').innerHTML = `
    <div class="col-sm-3"><div class="text-secondary" style="font-size:11px;">Телефон</div>${u.phone}</div>
    <div class="col-sm-3"><div class="text-secondary" style="font-size:11px;">Сегмент</div>${u.segment}</div>
    <div class="col-sm-3"><div class="text-secondary" style="font-size:11px;">Последний визит</div>${u.lastVisit}</div>
    <div class="col-sm-3"><div class="text-secondary" style="font-size:11px;">LTV</div>${u.ltv}</div>`;

  const cars = u.cars.map(id => RUMO_DATA.cars[id]);
  document.getElementById('mcCars').innerHTML = cars.map(c => `
    <div class="d-flex align-items-center justify-content-between py-2 border-bottom">
      <div class="d-flex align-items-center gap-3">
        ${rumoGauge(c.health, 44)}
        <div><div style="font-size:13.5px;">${c.make} ${c.model}</div>${rumoPlate(c.plate)}</div>
      </div>
      <div class="text-secondary" style="font-size:12.5px;">${c.mileage.toLocaleString('ru-RU')} км</div>
    </div>`).join('') || '<div class="text-secondary">Нет автомобилей</div>';

  const carIds = u.cars;
  const visits = Object.values(RUMO_DATA.visits).filter(v => carIds.includes(v.car) && v.total !== undefined);
  document.getElementById('mcHistory').innerHTML = visits.length ? `<table class="table rumo-table"><tbody>` + visits.map(v => `
    <tr class="clickable" onclick="openOrderDetail('${v.id}')">
      <td>${v.date}</td><td class="text-secondary">${v.reason}</td><td>${rumoPlate('№ '+v.order,{ghost:true})}</td>
      <td class="text-end fw-medium">${rumoMoney(v.total)}</td><td class="text-end"><i class="ti ti-chevron-right text-secondary"></i></td>
    </tr>`).join('') + `</tbody></table>` : '<div class="text-secondary">Визитов пока не было</div>';

  const recs = Object.values(RUMO_DATA.recommendations).filter(r => carIds.includes(r.car));
  document.getElementById('mcRecs').innerHTML = recs.length ? recs.map(r => `
    <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
      <div><div style="font-size:13.5px;">${r.title}</div><div class="text-secondary" style="font-size:11.5px;">${r.node}</div></div>
      ${rumoPill(r.status, r.label)}
    </div>`).join('') : '<div class="text-secondary">Рекомендаций нет</div>';

  const comm = RUMO_DATA.communications[userId] || [];
  document.getElementById('mcComm').innerHTML = comm.length ? comm.map(c => `
    <div class="d-flex gap-3 py-2 border-bottom">
      <i class="ti ${c.ch==='sms'?'ti-message':'ti-brand-whatsapp'} text-secondary"></i>
      <div><div style="font-size:13px;">${c.text}</div><div class="text-secondary" style="font-size:11px;">${c.date}</div></div>
    </div>`).join('') + `<button class="btn btn-sm mt-2" style="border:1px solid var(--rumo-line);border-radius:8px;"><i class="ti ti-send"></i> Написать клиенту</button>`
    : '<div class="text-secondary mb-2">Переписки ещё не было</div><button class="btn btn-sm" style="border:1px solid var(--rumo-line);border-radius:8px;"><i class="ti ti-send"></i> Написать клиенту</button>';

  RumoStack.open('modalClient');
}

function openOrderDetail(visitId){
  const v = RUMO_DATA.visits[visitId];
  const c = RUMO_DATA.cars[v.car];
  document.getElementById('ocCrumb').textContent = c.make + ' ' + c.model;
  document.getElementById('ocTitle').textContent = 'Визит от ' + v.date;
  document.getElementById('ocMileage').textContent = v.mileage.toLocaleString('ru-RU') + ' км';
  document.getElementById('ocOrder').innerHTML = rumoPlate('№ ' + v.order, {ghost:true});
  document.getElementById('ocWorks').innerHTML = v.works.map(w => `<div class="d-flex justify-content-between" style="font-size:13.5px;"><span>${w[0]}</span><span>${rumoMoney(w[1])}</span></div>`).join('');
  document.getElementById('ocTotal').textContent = rumoMoney(v.total);
  RumoStack.open('modalClientOrder');
}
