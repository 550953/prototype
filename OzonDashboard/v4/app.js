/* =========================================================
   OzonBot Panel — общий JS-каркас
   Рисует сайдбар/топбар/консоль, даёт модалки-визарды, тосты.
   Ничего не требует: ни сервера, ни сборки, ни CDN-фреймворков.
   ========================================================= */

const OzonBot = (function(){

  /* ---------------- ИКОНКИ (feather-style, currentColor) ---------------- */
  const ICONS = {
    home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/>',
    box:'<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
    warehouse:'<path d="M3 21V10l9-6 9 6v11"/><path d="M7 21v-7h10v7"/><path d="M3 10h18"/>',
    tag:'<path d="M20 12.6 12.6 20a2 2 0 0 1-2.8 0l-6.8-6.8a2 2 0 0 1 0-2.8L10.6 3H19a1 1 0 0 1 1 1v8.6Z"/><circle cx="15" cy="8" r="1.4"/>',
    percent:'<circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M19 5 5 19"/>',
    megaphone:'<path d="M3 10v4a1 1 0 0 0 1 1h2l4 5V4l-4 5H4a1 1 0 0 0-1 1Z"/><path d="M15 8a4 4 0 0 1 0 8"/><path d="M18 5a8 8 0 0 1 0 14"/>',
    route:'<circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8 19h6a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4h-.5"/>',
    truck:'<rect x="1" y="6" width="14" height="11" rx="1"/><path d="M15 10h4l3 3.5V17h-7z"/><circle cx="6" cy="19" r="1.8"/><circle cx="17.5" cy="19" r="1.8"/>',
    plug:'<path d="M9 2v5"/><path d="M15 2v5"/><path d="M6 9h12v3a6 6 0 0 1-12 0Z"/><path d="M12 18v4"/>',
    settings:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.5a7.7 7.7 0 0 0 0-3l2-1.5-2-3.4-2.3.9a7.6 7.6 0 0 0-2.6-1.5L14 2h-4l-.5 2.5a7.6 7.6 0 0 0-2.6 1.5l-2.3-.9-2 3.4 2 1.5a7.7 7.7 0 0 0 0 3l-2 1.6 2 3.4 2.3-.9c.8.7 1.6 1.2 2.6 1.5L10 22h4l.5-2.4c1-.3 1.9-.8 2.6-1.5l2.3.9 2-3.4Z"/>',
    chevronRight:'<path d="m9 6 6 6-6 6"/>',
    chevronDown:'<path d="m6 9 6 6 6-6"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    bell:'<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9a2.8 2.8 0 0 1 5.4.9c0 1.9-2.6 2.1-2.6 3.6"/><path d="M12 17.2v.1"/>',
    user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
    logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    refresh:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',
    plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
    edit:'<path d="m17 3 4 4L9 19l-4.5 1L6 15.5Z"/>',
    trash:'<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    x:'<path d="M18 6 6 18"/><path d="M6 6l12 12"/>',
    alert:'<path d="M10.3 3.9 1.9 18a1.8 1.8 0 0 0 1.5 2.7h17.2A1.8 1.8 0 0 0 22.1 18L13.7 3.9a1.8 1.8 0 0 0-3.4 0Z"/><path d="M12 9.5v4"/><path d="M12 17v.1"/>',
    info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5"/><path d="M12 7.5v.1"/>',
    filter:'<path d="M4 5h16l-6.5 7.5V19l-3 1.6v-8.1Z"/>',
    dots:'<circle cx="12" cy="5.5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="18.5" r="1.3"/>',
    external:'<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
    shield:'<path d="M12 3 4.5 5.6v6c0 4.6 3.2 8 7.5 9.4 4.3-1.4 7.5-4.8 7.5-9.4v-6Z"/><path d="m9 12 2 2 4-4.5"/>',
    upload:'<path d="M12 16V4"/><path d="m6.5 9 5.5-5 5.5 5"/><path d="M4 16.5v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    download:'<path d="M12 4v12"/><path d="m6.5 11 5.5 5 5.5-5"/><path d="M4 16.5v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    sliders:'<path d="M4 6h9"/><path d="M17 6h3"/><path d="M4 12h3"/><path d="M11 12h9"/><path d="M4 18h13"/><path d="M21 18h-0"/><circle cx="14" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7v5.3l3.6 2.1"/>',
    checkCircle:'<circle cx="12" cy="12" r="9.5"/><path d="m8.3 12.3 2.5 2.5 5-5.4"/>',
    xCircle:'<circle cx="12" cy="12" r="9.5"/><path d="m14.8 9.2-5.6 5.6"/><path d="m9.2 9.2 5.6 5.6"/>',
    zap:'<path d="M12.5 3 5 13.5h5.7L11 21l7.5-10.5h-5.7Z"/>',
    database:'<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5V12c0 1.7 3.6 3 8 3s8-1.3 8-3V5.5"/><path d="M4 12v6.5c0 1.7 3.6 3 8 3s8-1.3 8-3V12"/>',
    list:'<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="M4.5 6h.01"/><path d="M4.5 12h.01"/><path d="M4.5 18h.01"/>',
    eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    arrowRight:'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    boxes:'<path d="M3 8.5 8 6l5 2.5v5L8 16 3 13.5Z"/><path d="M13 11l5-2.5 4.5 2.2v5L18 18l-5-2.5"/><path d="M8 16v3"/><path d="M18 18v3"/>',
    key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8"/><path d="m16 7 2.5 2.5"/><path d="m13.5 9.5 2 2"/>',
    calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3.5 10h17"/>',
    target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>',
    barchart:'<path d="M4 20V10"/><path d="M12 20V4"/><path d="M20 20v-7"/>'
  };
  function icon(name, cls){
    return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||'')+'</svg>';
  }

  /* ---------------- НАВИГАЦИЯ ---------------- */
  const NAV = [
    {items:[
      {id:'obzor', label:'Обзор', href:'index.html#dashboard', icon:'home'},
      {id:'tovary', label:'Товары', href:'tovary.html', icon:'box'},
      {id:'sklady', label:'Склады', href:'sklady.html', icon:'warehouse'},
      {id:'ceny', label:'Цены', href:'tsenoobrazovanie.html', icon:'tag'}
    ]},
    {label:'Монетизация', items:[
      {id:'akcii', label:'Акции', href:'aktsii.html', icon:'percent'},
      {id:'reklama', label:'Реклама', href:'reklama.html', icon:'megaphone'}
    ]},
    {label:'Доставка', collapse:'dostavka', items:[
      {id:'kgd-sigma', label:'КГД Сигма', href:'kgd-sigma.html', icon:'route'},
      {id:'kgd-duga', label:'КГД Дуга', href:'kgd-duga.html', icon:'route'},
      {id:'kgd-forda', label:'КГД Форда', href:'kgd-forda.html', icon:'route'},
      {id:'kgd-razborny', label:'КГД Разборный', href:'kgd-razborny.html', icon:'route'},
      {id:'pek', label:'ПЭК', href:'pek.html', icon:'truck'},
      {id:'kurier', label:'Коннекторы курьер', href:'kurier-konnektory.html', icon:'plug'}
    ]},
    {items:[
      {id:'nastroyki', label:'Настройки', href:'nastroyki.html', icon:'settings'}
    ]}
  ];

  function renderSidebar(activeId){
    const mount = document.getElementById('shell-sidebar');
    if(!mount) return;
    const navOpen = JSON.parse(localStorage.getItem('ozonbot_navopen')||'{"dostavka":true}');
    let html = '<div class="sidebar-brand"><div class="mark">OB</div><div class="name">Ozon<span>Bot</span><br><span style="font-size:10.5px;color:var(--text-faint);font-weight:600;">Panel · v3.1</span></div></div>';
    html += '<div class="sidebar-scroll">';
    NAV.forEach(section=>{
      if(section.label) html += '<div class="nav-group-label">'+section.label+'</div>';
      if(section.collapse){
        const open = navOpen[section.collapse] !== false;
        const childActive = section.items.some(i=>i.id===activeId);
        html += '<div class="nav-group '+(open||childActive?'open':'')+'" data-collapse="'+section.collapse+'">';
        html += '<div class="nav-item parent" data-toggle-collapse="'+section.collapse+'"><span class="ic">'+icon('route')+'</span><span>Доставка</span><span class="chev">'+icon('chevronRight')+'</span></div>';
        html += '<div class="nav-sub">';
        section.items.forEach(it=>{
          html += navItemHtml(it, activeId);
        });
        html += '</div></div>';
      } else {
        section.items.forEach(it=>{ html += navItemHtml(it, activeId); });
      }
    });
    html += '</div>';

    const db = getDB();
    html += '<div class="sidebar-footer">';
    html += '<div class="sys-status">';
    html += '<div class="row"><span class="dot '+(db.connection.connected?'':'off')+'"></span><span>API <b>'+(db.connection.connected?'подключён':'отключён')+'</b></span></div>';
    html += '<div class="row"><span class="dot '+(db.connection.autoMode?'':'off')+'"></span><span>Авто-режим: каждые <b>'+db.connection.cycleInterval+' мин</b></span></div>';
    html += '</div>';
    html += '<div class="account-chip" id="sidebar-account"><div class="avatar">A</div><div class="who"><div class="n">admin</div><div class="r">Владелец аккаунта</div></div>'+icon('chevronRight','')+'</div>';
    html += '</div>';
    mount.innerHTML = html;

    mount.querySelectorAll('[data-toggle-collapse]').forEach(el=>{
      el.addEventListener('click', ()=>{
        const key = el.getAttribute('data-toggle-collapse');
        const group = el.closest('.nav-group');
        const isOpen = group.classList.toggle('open');
        const st = JSON.parse(localStorage.getItem('ozonbot_navopen')||'{}');
        st[key] = isOpen;
        localStorage.setItem('ozonbot_navopen', JSON.stringify(st));
      });
    });
    const acc = document.getElementById('sidebar-account');
    if(acc) acc.addEventListener('click', ()=>{ window.location.href = 'nastroyki.html'; });
  }
  function navItemHtml(it, activeId){
    return '<a class="nav-item '+(it.id===activeId?'active':'')+'" href="'+it.href+'"><span class="ic">'+icon(it.icon)+'</span><span>'+it.label+'</span></a>';
  }

  /* ---------------- ТОПБАР ---------------- */
  function renderTopbar(opts){
    const mount = document.getElementById('shell-topbar');
    if(!mount) return;
    opts = opts||{};
    const db = getDB();
    let html = '';
    html += '<div class="topbar-title"><h1>'+(opts.title||'')+'</h1>'+(opts.crumb?'<div class="crumb">'+opts.crumb+'</div>':'')+'</div>';
    html += '<div class="topbar-actions">';
    html += '<div class="autotoggle-wrap">Авто-режим <button class="switch '+(db.connection.autoMode?'on':'')+'" id="tb-auto"></button></div>';
    html += '<div class="conn-pill '+(db.connection.connected?'':'off')+'" id="tb-conn"><span class="pulse"></span>'+(db.connection.connected?'Подключено':'Отключено')+'</div>';
    html += '<button class="icon-btn" id="tb-bell">'+icon('bell')+(db.stats.errors>0?'<span class="badge-dot">'+db.stats.errors+'</span>':'')+'</button>';
    html += '<button class="icon-btn" id="tb-help">'+icon('help')+'</button>';
    html += '<div class="userменю">';
    html += '<div class="user-trigger" id="tb-user"><div class="avatar">A</div><span>admin</span>'+icon('chevronDown')+'</div>';
    html += '<div class="dropdown" id="tb-user-dd">';
    html += '<a href="nastroyki.html" class="ddi">'+icon('settings')+' Настройки</a>';
    html += '<a href="#" class="ddi" id="tb-reset-demo">'+icon('refresh')+' Сбросить демо-данные</a>';
    html += '<hr>';
    html += '<a href="#" class="ddi danger" id="tb-logout">'+icon('logout')+' Выйти</a>';
    html += '</div></div>';
    html += '</div>';
    mount.innerHTML = html;

    document.getElementById('tb-auto').addEventListener('click', function(){
      const d = getDB(); d.connection.autoMode = !d.connection.autoMode; saveDB(d);
      this.classList.toggle('on');
      toast(d.connection.autoMode?'success':'info', d.connection.autoMode?'Авто-режим включён':'Авто-режим выключен', d.connection.autoMode?'Бот продолжит цикл каждые '+d.connection.cycleInterval+' мин':'Действия нужно запускать вручную');
      addLog(d.connection.autoMode?'ok':'warn', d.connection.autoMode?'Автоматический режим запущен':'Автоматический режим остановлен');
      renderSidebar(document.body.getAttribute('data-page'));
    });
    document.getElementById('tb-conn').addEventListener('click', ()=> openConnectionModal());
    document.getElementById('tb-bell').addEventListener('click', ()=> openNotificationsPopover());
    document.getElementById('tb-help').addEventListener('click', ()=> toast('info','Справка','Документация появится в следующей версии бота.'));
    const userTrigger = document.getElementById('tb-user');
    const userDD = document.getElementById('tb-user-dd');
    userTrigger.addEventListener('click', (e)=>{ e.stopPropagation(); userDD.classList.toggle('show'); });
    document.addEventListener('click', ()=> userDD.classList.remove('show'));
    document.getElementById('tb-logout').addEventListener('click', (e)=>{ e.preventDefault(); setAuthed(false); window.location.href='index.html'; });
    document.getElementById('tb-reset-demo').addEventListener('click', (e)=>{
      e.preventDefault();
      confirmDialog('Сбросить демо-данные?', 'Все изменения (цены, акции, кампании, правила) вернутся к исходным демо-значениям.', 'Сбросить', ()=>{
        resetDB(); toast('success','Данные сброшены','Демо-база возвращена к исходному состоянию'); setTimeout(()=>location.reload(), 700);
      });
    });
  }

  function openConnectionModal(){
    const db = getDB();
    const body = '' +
      '<div class="field"><label>Client ID</label><input id="cm-cid" value="'+db.connection.clientId+'"></div>' +
      '<div class="field"><label>API Key</label><input id="cm-key" type="password" value="'+db.connection.apiKey+'"></div>' +
      '<div class="checkline"><input type="checkbox" id="cm-connected" '+(db.connection.connected?'checked':'')+'><div class="lbl">Соединение активно<div class="d">Отключите, если хотите приостановить обмен данными с Ozon API</div></div></div>';
    openModal({
      title:'Подключение к Ozon API', sub:'Client ID и ключ используются для всех вкладок бота',
      body, wide:false,
      footer:[
        {label:'Отмена', cls:'btn-ghost', close:true},
        {label:'Сохранить', cls:'btn-primary', action:()=>{
          const d = getDB();
          d.connection.clientId = document.getElementById('cm-cid').value.trim();
          d.connection.apiKey = document.getElementById('cm-key').value.trim();
          d.connection.connected = document.getElementById('cm-connected').checked;
          saveDB(d);
          closeModal();
          toast('success','Подключение обновлено','Настройки API сохранены');
          addLog('ok','Настройки подключения изменены');
          renderTopbar({title:document.querySelector('.topbar-title h1').textContent});
          renderSidebar(document.body.getAttribute('data-page'));
        }}
      ]
    });
  }

  function openNotificationsPopover(){
    const db = getDB();
    const items = db.logs.slice(0,6).map(l=>{
      const map = {ok:['checkCircle','green'], warn:['alert','orange'], err:['xCircle','red'], info:['info','blue']};
      const [ic,cl] = map[l.level]||['info','blue'];
      return '<div class="qa" style="cursor:default"><div class="qi '+cl+'" style="background:var(--'+(cl==='green'?'success':cl==='orange'?'warning':cl==='red'?'danger':'accent')+'-tint);color:var(--'+(cl==='green'?'success':cl==='orange'?'warning':cl==='red'?'danger':'accent')+')">'+icon(ic)+'</div><div style="flex:1"><div style="font-weight:700;font-size:12.8px">'+l.text+'</div><div style="font-size:11.5px;color:var(--text-faint)">'+l.time+(l.detail?' · '+l.detail:'')+'</div></div></div>';
    }).join('');
    openModal({
      title:'Уведомления', sub:db.stats.errors+' требуют внимания',
      body:'<div class="quick-actions" style="margin:-20px;">'+items+'</div>',
      footer:[{label:'Открыть журнал действий', cls:'btn-ghost', action:()=>{ closeModal(); openConsole(); }}, {label:'Закрыть', cls:'btn-primary', close:true}]
    });
  }

  /* ---------------- КОНСОЛЬ ЛОГОВ ---------------- */
  function renderConsoleShell(){
    if(document.getElementById('console-toggle-btn')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = '' +
      '<button class="console-toggle" id="console-toggle-btn"><span class="cdot"></span>'+icon('list')+' Журнал действий</button>' +
      '<div class="console-drawer" id="console-drawer">' +
        '<div class="chead"><b>Журнал действий бота</b><span class="sp"></span><button id="console-clear">Очистить</button><button id="console-close">Свернуть</button></div>' +
        '<div class="console-body" id="console-body"></div>' +
      '</div>';
    document.body.appendChild(wrap);
    document.getElementById('console-toggle-btn').addEventListener('click', openConsole);
    document.getElementById('console-close').addEventListener('click', closeConsole);
    document.getElementById('console-clear').addEventListener('click', ()=>{
      const d = getDB(); d.logs=[]; saveDB(d); renderConsoleBody();
    });
    renderConsoleBody();
  }
  function renderConsoleBody(){
    const body = document.getElementById('console-body');
    if(!body) return;
    const db = getDB();
    if(db.logs.length===0){ body.innerHTML = '<div style="color:#5B6478;padding:20px 0;">Логов пока нет.</div>'; return; }
    body.innerHTML = db.logs.map(logLineHtml).join('');
  }
  function logLineHtml(l){
    const labelMap = {ok:'OK', warn:'WARN', err:'ERR', info:'INFO'};
    return '<div class="log-line '+l.level+'"><span class="lt">'+l.time+'</span><span class="lb">['+(labelMap[l.level]||'INFO')+']</span><span class="lm">'+l.text+(l.detail?' — '+l.detail:'')+'</span></div>';
  }
  function pushLogLine(l){
    const body = document.getElementById('console-body');
    if(!body) return;
    const empty = body.querySelector('div[style*="Логов"]');
    if(empty) body.innerHTML='';
    body.insertAdjacentHTML('afterbegin', logLineHtml(l));
  }
  function openConsole(){ renderConsoleBody(); document.getElementById('console-drawer').classList.add('show'); }
  function closeConsole(){ document.getElementById('console-drawer').classList.remove('show'); }

  /* ---------------- МОДАЛКИ ---------------- */
  function ensureOverlay(){
    let ov = document.getElementById('modal-overlay');
    if(!ov){
      ov = document.createElement('div');
      ov.className='overlay';
      ov.id='modal-overlay';
      document.body.appendChild(ov);
      ov.addEventListener('click', (e)=>{ if(e.target===ov) closeModal(); });
    }
    return ov;
  }
  function openModal(cfg){
    const ov = ensureOverlay();
    let footHtml = '';
    (cfg.footer||[]).forEach((b,i)=>{
      footHtml += '<button class="btn '+(b.cls||'btn-ghost')+'" data-mf="'+i+'">'+b.label+'</button>';
    });
    ov.innerHTML = '<div class="modal '+(cfg.wide?'wide':'')+'">' +
      '<div class="modal-head"><div><h3>'+cfg.title+'</h3>'+(cfg.sub?'<div class="sub">'+cfg.sub+'</div>':'')+'</div><button class="modal-close" id="modal-x">'+icon('x')+'</button></div>' +
      (cfg.steps ? '' : '') +
      '<div class="modal-body">'+cfg.body+'</div>' +
      '<div class="modal-foot"><div class="sp"></div>'+footHtml+'</div>' +
      '</div>';
    ov.classList.add('show');
    document.getElementById('modal-x').addEventListener('click', closeModal);
    (cfg.footer||[]).forEach((b,i)=>{
      ov.querySelector('[data-mf="'+i+'"]').addEventListener('click', ()=>{
        if(b.action) b.action();
        if(b.close) closeModal();
      });
    });
    if(cfg.onMount) cfg.onMount(ov);
  }
  function closeModal(){
    const ov = document.getElementById('modal-overlay');
    if(ov) ov.classList.remove('show');
  }
  function confirmDialog(title, msg, actionLabel, onConfirm){
    openModal({
      title:title, body:'<p style="font-size:13.5px;color:var(--text-muted);line-height:1.6;">'+msg+'</p>',
      footer:[{label:'Отмена', cls:'btn-ghost', close:true},{label:actionLabel, cls:'btn-danger', action:()=>{ onConfirm(); closeModal(); }}]
    });
  }

  /* ---------------- ВИЗАРД (многошаговая модалка) ---------------- */
  function openWizard(cfg){
    // cfg: {title, sub, wide, steps:[{label, render(state), validate(state)->true/errStr}], onFinish(state)}
    const ov = ensureOverlay();
    const state = cfg.initialState ? JSON.parse(JSON.stringify(cfg.initialState)) : {};
    let cur = 0;
    function stepsTrackHtml(){
      return cfg.steps.map((s,i)=>'<div class="st '+(i<cur?'done':i===cur?'active':'')+'"></div>').join('');
    }
    function paint(){
      const s = cfg.steps[cur];
      ov.innerHTML = '<div class="modal '+(cfg.wide?'wide':'')+'">' +
        '<div class="modal-head"><div><h3>'+cfg.title+'</h3>'+(cfg.sub?'<div class="sub">'+cfg.sub+'</div>':'')+'</div><button class="modal-close" id="wz-x">'+icon('x')+'</button></div>' +
        '<div class="steps-track">'+stepsTrackHtml()+'</div>' +
        '<div class="steps-label">Шаг <b>'+(cur+1)+'</b> из '+cfg.steps.length+' — '+s.label+'</div>' +
        '<div class="modal-body" id="wz-body"></div>' +
        '<div class="modal-foot">' +
          '<button class="btn btn-ghost" id="wz-back" '+(cur===0?'style="visibility:hidden"':'')+'>Назад</button>' +
          '<div class="sp"></div>' +
          '<button class="btn btn-ghost" id="wz-cancel">Отмена</button>' +
          '<button class="btn btn-primary" id="wz-next">'+(cur===cfg.steps.length-1?(cfg.finishLabel||'Готово'):'Далее')+'</button>' +
        '</div></div>';
      document.getElementById('wz-body').innerHTML = s.render(state);
      if(s.onMount) s.onMount(state, ov);
      document.getElementById('wz-x').addEventListener('click', closeModal);
      document.getElementById('wz-cancel').addEventListener('click', closeModal);
      document.getElementById('wz-back').addEventListener('click', ()=>{ if(cur>0){ cur--; paint(); } });
      document.getElementById('wz-next').addEventListener('click', ()=>{
        const err = s.validate ? s.validate(state) : null;
        if(err){ toast('error','Проверьте данные', err); return; }
        if(s.collect) s.collect(state);
        if(cur < cfg.steps.length-1){ cur++; paint(); }
        else { cfg.onFinish(state); closeModal(); }
      });
    }
    paint();
    ov.classList.add('show');
  }

  /* ---------------- ТОСТЫ ---------------- */
  function ensureToastStack(){
    let st = document.getElementById('toast-stack');
    if(!st){ st = document.createElement('div'); st.id='toast-stack'; st.className='toast-stack'; document.body.appendChild(st); }
    return st;
  }
  function toast(type, title, msg){
    const st = ensureToastStack();
    const iconMap = {success:'check', error:'x', info:'info'};
    const el = document.createElement('div');
    el.className = 'toast '+type;
    el.innerHTML = '<div class="ti">'+icon(iconMap[type]||'info')+'</div><div class="msg"><b>'+title+'</b>'+(msg?'<span>'+msg+'</span>':'')+'</div>';
    st.appendChild(el);
    setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(6px)'; el.style.transition='all .2s'; setTimeout(()=>el.remove(),200); }, 4200);
  }

  /* ---------------- МИНИ-ГРАФИКИ (без библиотек) ---------------- */
  function sparklineSvg(values, color, w, h){
    w = w||90; h = h||30;
    const max = Math.max(...values), min = Math.min(...values);
    const range = (max-min)||1;
    const step = w/(values.length-1);
    const pts = values.map((v,i)=> [i*step, h - ((v-min)/range)*h*0.85 - h*0.05]);
    const path = pts.map((p,i)=> (i===0?'M':'L')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
    const areaPath = path + ' L'+w+','+h+' L0,'+h+' Z';
    const gid = 'sg'+Math.random().toString(36).slice(2,8);
    return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="'+color+'" stop-opacity="0.35"/><stop offset="100%" stop-color="'+color+'" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="'+areaPath+'" fill="url(#'+gid+')"/><path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  function lineChartSvg(series, labels, opts){
    opts = opts||{};
    const w = opts.w||760, h = opts.h||220, pad = {t:16,r:16,b:26,l:44};
    const all = series.flatMap(s=>s.data);
    const max = Math.ceil(Math.max(...all)*1.15/1000)*1000 || Math.max(...all)*1.15 || 10;
    const min = Math.min(0, Math.min(...all));
    const plotW = w-pad.l-pad.r, plotH = h-pad.t-pad.b;
    const xStep = plotW/(labels.length-1);
    function xy(i,v){ return [pad.l + i*xStep, pad.t + plotH - ((v-min)/(max-min))*plotH]; }
    let grid = '';
    const gridLines = 4;
    for(let g=0; g<=gridLines; g++){
      const y = pad.t + (plotH/gridLines)*g;
      const val = Math.round(max - (max-min)/gridLines*g);
      grid += '<line x1="'+pad.l+'" x2="'+(w-pad.r)+'" y1="'+y+'" y2="'+y+'" stroke="#EEF1F5" stroke-width="1"/>';
      grid += '<text x="'+(pad.l-8)+'" y="'+(y+4)+'" font-size="10.5" fill="#98A2B3" text-anchor="end" font-family="Inter, sans-serif">'+fmtCompact(val)+'</text>';
    }
    let xLabels = labels.map((l,i)=>{ const [x] = xy(i,0); return '<text x="'+x+'" y="'+(h-6)+'" font-size="10.5" fill="#98A2B3" text-anchor="middle" font-family="Inter, sans-serif">'+l+'</text>'; }).join('');
    let paths = series.map(s=>{
      const pts = s.data.map((v,i)=> xy(i,v));
      const path = pts.map((p,i)=>(i===0?'M':'L')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
      const area = path+' L'+pts[pts.length-1][0].toFixed(1)+','+(pad.t+plotH)+' L'+pts[0][0].toFixed(1)+','+(pad.t+plotH)+' Z';
      const gid = 'lg'+Math.random().toString(36).slice(2,8);
      const dots = pts.map(p=>'<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3" fill="#fff" stroke="'+s.color+'" stroke-width="2"/>').join('');
      return '<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+s.color+'" stop-opacity="0.22"/><stop offset="100%" stop-color="'+s.color+'" stop-opacity="0"/></linearGradient></defs>' +
        '<path d="'+area+'" fill="url(#'+gid+')"/>' +
        '<path d="'+path+'" fill="none" stroke="'+s.color+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' + dots;
    }).join('');
    return '<svg viewBox="0 0 '+w+' '+h+'" width="100%" height="'+h+'" style="overflow:visible">'+grid+paths+xLabels+'</svg>';
  }
  function fmtCompact(n){
    if(Math.abs(n)>=1000000) return (n/1000000).toFixed(1).replace('.0','')+'M';
    if(Math.abs(n)>=1000) return (n/1000).toFixed(0)+'K';
    return String(n);
  }

  /* ---------------- УТИЛИТЫ ---------------- */
  function escapeHtml(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function debounce(fn, ms){ let t; return function(...a){ clearTimeout(t); t=setTimeout(()=>fn.apply(this,a), ms||250); }; }
  function riskBadge(planned, min){
    if(!min) return '<span class="badge gray">без мин.цены</span>';
    return planned < min ? '<span class="badge red">'+icon('alert')+' ниже мин.цены</span>' : '<span class="badge green">'+icon('checkCircle')+' в норме</span>';
  }
  function statusBadge(map){ /* placeholder for future use */ return ''; }

  /* ---------------- ИНИЦИАЛИЗАЦИЯ СТРАНИЦЫ ---------------- */
  function initPage(pageId, topbarOpts){
    document.body.setAttribute('data-page', pageId);
    renderSidebar(pageId);
    renderTopbar(topbarOpts);
    renderConsoleShell();
  }

  return {
    icon, getDB, saveDB, addLog,
    renderSidebar, renderTopbar, initPage,
    openModal, closeModal, confirmDialog, openWizard,
    openConsole, closeConsole, pushLogLine,
    toast, sparklineSvg, lineChartSvg, fmtCompact,
    escapeHtml, debounce, riskBadge
  };
})();
