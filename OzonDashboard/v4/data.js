/* =========================================================
   OzonBot Panel — единая «база данных» (JSON в localStorage)
   Работает без сервера: файл открывается напрямую (file://)
   Все страницы читают/пишут через getDB() / saveDB()
   ========================================================= */

const DB_KEY = 'ozonbot_db_v1';
const AUTH_KEY = 'ozonbot_auth_v1';

function nowTime(){
  const d = new Date();
  return d.toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'});
}
function todayLabel(){
  const d = new Date();
  return d.toLocaleDateString('ru-RU', {day:'2-digit', month:'short'});
}
function uid(prefix){ return prefix + '_' + Math.random().toString(36).slice(2,9); }
function fmtMoney(n){ return Number(n||0).toLocaleString('ru-RU') + ' ₽'; }
function fmtNum(n){ return Number(n||0).toLocaleString('ru-RU'); }

/* ---------- Дефолтные данные (первый запуск) ---------- */
function buildDefaultDB(){
  const products = [
    {id:'p1', status:true, article:'Н26/сигма-авто/6м', sku:'5468501789', productId:'5959520942', name:'Насос топливный Н26, авто-муфта, 6 мес.', price:400669, minPrice:352000, minPriceFile:0, oldPriceExcel:0, oldPrice:642300, marketingPrice:400669, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:true, category:'Насосы'},
    {id:'p2', status:true, article:'Б26/сигма-авто/6м', sku:'5468931086', productId:'5960011263', name:'Насос топливный Б26, авто-муфта, 6 мес.', price:260000, minPrice:232650, minPriceFile:0, oldPriceExcel:0, oldPrice:642300, marketingPrice:260000, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:true, category:'Насосы'},
    {id:'p3', status:true, article:'А26/сигма-авто/6м', sku:'5469068882', productId:'5960162584', name:'Насос топливный А26, авто-муфта, 6 мес.', price:260000, minPrice:232650, minPriceFile:0, oldPriceExcel:0, oldPrice:450000, marketingPrice:260000, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:false, category:'Насосы'},
    {id:'p4', status:false, article:'Д26/60х60-столб', sku:'3397068043', productId:'3440509707', name:'Двутавр Д26 60х60, столбовой', price:15240, minPrice:12700, minPriceFile:0, oldPriceExcel:0, oldPrice:19050, marketingPrice:15240, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:false, category:'Столбы'},
    {id:'p5', status:false, article:'Д26/80х80-столб', sku:'3409301216', productId:'3440533621', name:'Двутавр Д26 80х80, столбовой', price:19488, minPrice:16240, minPriceFile:0, oldPriceExcel:0, oldPrice:24360, marketingPrice:19488, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:false, category:'Столбы'},
    {id:'p6', status:false, article:'Д26/100х100-столб', sku:'3408962988', productId:'3440545356', name:'Двутавр Д26 100х100, столбовой', price:21600, minPrice:18000, minPriceFile:0, oldPriceExcel:0, oldPrice:27000, marketingPrice:21600, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:false, category:'Столбы'},
    {id:'p7', status:true, article:'Д26/20х40-просечн', sku:'3400127058', productId:'3440626822', name:'Просечка Д26 20х40', price:12120, minPrice:10100, minPriceFile:0, oldPriceExcel:0, oldPrice:15150, marketingPrice:12120, colorIndex:'WITH_INDEX', boostCurrent:2.0, boostSum:7.0, inAction:false, category:'Просечки'},
    {id:'p8', status:true, article:'Щётки стеклооч.', sku:'3142289926', productId:'3142289001', name:'Щётки стеклоочистителя, к-т 2 шт', price:1239, minPrice:990, minPriceFile:0, oldPriceExcel:0, oldPrice:1590, marketingPrice:1239, colorIndex:'INDEXED', boostCurrent:1.0, boostSum:6.0, inAction:false, category:'Аксессуары'},
    {id:'p9', status:true, article:'Масло SYNTHETIC', sku:'6730012450', productId:'6730012001', name:'Масло моторное SYNTHETIC 5W-40, 4л', price:3560, minPrice:3200, minPriceFile:0, oldPriceExcel:0, oldPrice:4200, marketingPrice:3560, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:false, category:'Масла'},
    {id:'p10', status:true, article:'Фильтр возд. AF-202', sku:'4562310012', productId:'4562310001', name:'Фильтр воздушный AF-202', price:1120, minPrice:940, minPriceFile:0, oldPriceExcel:0, oldPrice:1450, marketingPrice:1120, colorIndex:'INDEXED', boostCurrent:1.5, boostSum:6.5, inAction:false, category:'Фильтры'},
    {id:'p11', status:true, article:'Тормозные колодки', sku:'9832451120', productId:'9832451001', name:'Тормозные колодки передние, к-т', price:2470, minPrice:2100, minPriceFile:0, oldPriceExcel:0, oldPrice:3100, marketingPrice:2470, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:5.0, inAction:true, category:'Тормозная система'},
    {id:'p12', status:false, article:'Фильтр масл. А', sku:'5468535290', productId:'5468535001', name:'Фильтр масляный А', price:330636, minPrice:0, minPriceFile:0, oldPriceExcel:0, oldPrice:0, marketingPrice:330636, colorIndex:'WITHOUT_INDEX', boostCurrent:0, boostSum:0, inAction:false, category:'Фильтры'},
    {id:'p13', status:true, article:'Рулевая рейка', sku:'5446594516', productId:'5446594001', name:'Рулевая рейка в сборе', price:503628, minPrice:460000, minPriceFile:0, oldPriceExcel:0, oldPrice:560000, marketingPrice:503628, colorIndex:'WITH_INDEX', boostCurrent:3.0, boostSum:8.0, inAction:true, category:'Рулевое управление'},
    {id:'p14', status:true, article:'Волга Автором', sku:'5468523228', productId:'5468523001', name:'Комплект Волга Автором', price:353678, minPrice:320000, minPriceFile:0, oldPriceExcel:0, oldPrice:410000, marketingPrice:353678, colorIndex:'WITH_INDEX', boostCurrent:0, boostSum:5.0, inAction:false, category:'Комплекты'}
  ];

  const warehouses = [
    {id:'w1', name:'Хоругвино', city:'Московская обл.', stock:4820, inTransit:212, status:'ok', lastSync:'5 мин назад'},
    {id:'w2', name:'Тверь', city:'Тверская обл.', stock:2310, inTransit:64, status:'ok', lastSync:'5 мин назад'},
    {id:'w3', name:'Екатеринбург-Пышма', city:'Свердловская обл.', stock:1870, inTransit:0, status:'warn', lastSync:'2 часа назад'},
    {id:'w4', name:'Софьино', city:'Московская обл.', stock:3390, inTransit:118, status:'ok', lastSync:'6 мин назад'},
    {id:'w5', name:'Новосибирск', city:'Новосибирская обл.', stock:940, inTransit:20, status:'ok', lastSync:'11 мин назад'},
    {id:'w6', name:'Ростов-на-Дону', city:'Ростовская обл.', stock:1120, inTransit:0, status:'off', lastSync:'вчера, 18:40'}
  ];

  const promotions = [
    {id:'pr1', name:'Скидка недели: Автозапчасти', period:'28.08 – 03.09', requiredDiscount:15, status:'active'},
    {id:'pr2', name:'Флэш-скидка выходного дня', period:'30.08 – 31.08', requiredDiscount:20, status:'active'},
    {id:'pr3', name:'Осенняя распродажа', period:'01.09 – 15.09', requiredDiscount:10, status:'upcoming'},
    {id:'pr4', name:'Баллы за отзывы x2', period:'бессрочно', requiredDiscount:0, status:'active'},
    {id:'pr5', name:'Товар дня', period:'ежедневно, ротация', requiredDiscount:25, status:'active'}
  ];

  const promoParticipations = [
    {id:'pp1', promotionId:'pr1', productId:'p1', plannedPrice:340000, autoRaise:true, autoExit:true},
    {id:'pp2', promotionId:'pr1', productId:'p2', plannedPrice:221000, autoRaise:false, autoExit:true},
    {id:'pp3', promotionId:'pr2', productId:'p11', plannedPrice:1976, autoRaise:true, autoExit:true},
    {id:'pp4', promotionId:'pr1', productId:'p13', plannedPrice:428000, autoRaise:true, autoExit:false}
  ];

  const campaigns = [
    {id:'c1', name:'Трафарет — Насосы топливные', type:'Трафарет', products:['p1','p2','p3'], budgetDay:3500, bid:12, roas:18.4, status:'active', spent:48200},
    {id:'c2', name:'Поиск — Фильтры и масла', type:'Поиск', products:['p9','p10','p12'], budgetDay:1800, bid:8, roas:9.1, status:'active', spent:14300},
    {id:'c3', name:'Брендовая — Рулевое управление', type:'Брендовая полка', products:['p13'], budgetDay:2200, bid:15, roas:22.7, status:'paused', spent:9100},
    {id:'c4', name:'Трафарет — Комплекты Волга', type:'Трафарет', products:['p14'], budgetDay:1200, bid:9, roas:6.3, status:'active', spent:5200}
  ];

  const pricingRules = [
    {id:'r1', scope:'category', scopeValue:'Насосы', method:'percent_cost', value:12, autoRaise:true, protect:true, priority:1, status:'active'},
    {id:'r2', scope:'all', scopeValue:'', method:'percent_current', value:8, autoRaise:false, protect:true, priority:3, status:'active'},
    {id:'r3', scope:'sku', scopeValue:'p13,p14', method:'fixed', value:320000, autoRaise:true, protect:true, priority:1, status:'active'},
    {id:'r4', scope:'category', scopeValue:'Фильтры', method:'percent_cost', value:15, autoRaise:false, protect:false, priority:2, status:'paused'}
  ];

  const priceLog = [
    {time:'15:08', date:todayLabel(), product:'Н26/сигма-авто/6м', before:412000, after:400669, reason:'Акция'},
    {time:'15:05', date:todayLabel(), product:'Рулевая рейка', before:498000, after:503628, reason:'Защита мин.цены'},
    {time:'14:52', date:todayLabel(), product:'Тормозные колодки', before:2390, after:2470, reason:'Автоподъём под акцию'},
    {time:'14:20', date:todayLabel(), product:'Б26/сигма-авто/6м', before:265000, after:260000, reason:'Ручное изменение'},
    {time:'13:47', date:todayLabel(), product:'Волга Автором', before:360000, after:353678, reason:'Правило: % от текущей'}
  ];

  const connectors = {
    kgd: {
      sigma: [
        {id:'ks1', route:'Хоругвино → Сигма', leg:'Магистраль', tariff:'Стандарт', minLot:50, status:'active'},
        {id:'ks2', route:'Софьино → Сигма', leg:'Магистраль', tariff:'Экспресс', minLot:20, status:'active'},
        {id:'ks3', route:'Тверь → Сигма', leg:'Подвоз', tariff:'Стандарт', minLot:30, status:'paused'}
      ],
      duga: [
        {id:'kd1', route:'Хоругвино → Дуга', leg:'Магистраль', tariff:'Стандарт', minLot:40, status:'active'},
        {id:'kd2', route:'Екатеринбург → Дуга', leg:'Подвоз', tariff:'Стандарт', minLot:25, status:'active'}
      ],
      forda: [
        {id:'kf1', route:'Софьино → Форда', leg:'Магистраль', tariff:'Экспресс', minLot:15, status:'active'},
        {id:'kf2', route:'Новосибирск → Форда', leg:'Магистраль', tariff:'Стандарт', minLot:60, status:'paused'}
      ],
      razborny: [
        {id:'kr1', route:'Хоругвино → Разборный', leg:'Магистраль', tariff:'Негабарит', minLot:10, status:'active'},
        {id:'kr2', route:'Ростов-на-Дону → Разборный', leg:'Подвоз', tariff:'Стандарт', minLot:20, status:'off'}
      ]
    },
    pek: [
      {id:'pk1', route:'Москва → Регионы РФ', tariff:'ПЭК Экспресс', transit:'2-5 дн', status:'active'},
      {id:'pk2', route:'Москва → Сибирь', tariff:'ПЭК Стандарт', transit:'6-9 дн', status:'active'},
      {id:'pk3', route:'Москва → Юг РФ', tariff:'ПЭК Негабарит', transit:'4-7 дн', status:'paused'}
    ],
    couriers: [
      {id:'cd1', name:'СДЭК', connected:true, tariff:'Дверь-дверь', apiKey:'cdek_live_••••3391'},
      {id:'cd2', name:'Boxberry', connected:true, tariff:'До склада', apiKey:'bbry_••••1027'},
      {id:'cd3', name:'Достависта', connected:false, tariff:'—', apiKey:''},
      {id:'cd4', name:'Яндекс Доставка', connected:true, tariff:'Экспресс по городу', apiKey:'yndx_••••8842'},
      {id:'cd5', name:'DPD', connected:false, tariff:'—', apiKey:''},
      {id:'cd6', name:'Почта России', connected:true, tariff:'Стандарт', apiKey:'rp_••••0056'}
    ]
  };

  const users = [
    {id:'u1', login:'admin', name:'Администратор', role:'Владелец аккаунта', active:true}
  ];

  const logs = [
    {time:'15:09', level:'ok', text:'Автоматический режим запущен', detail:'Синхронизация каждые 15 минут'},
    {time:'15:08', level:'ok', text:'Цены обновлены', detail:'Обновлено 14 товаров'},
    {time:'15:07', level:'ok', text:'Остатки загружены', detail:'Обновлено 6 складов'},
    {time:'15:05', level:'info', text:'Аналитика обновлена', detail:''},
    {time:'15:02', level:'warn', text:'3 товара не обработаны', detail:'Ошибка получения данных по SKU'},
    {time:'14:59', level:'ok', text:'Синхронизация завершена', detail:''}
  ];

  return {
    connection:{clientId:'3902225', apiKey:'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6', connected:true, autoMode:true, cycleRunning:true, cycleInterval:15, version:'3.1'},
    products, warehouses, promotions, promoParticipations, campaigns, pricingRules, priceLog,
    connectors, users, logs,
    stats:{inAction:1609, stockDrops:0, errors:3}
  };
}

/* ---------- Работа с хранилищем ---------- */
function getDB(){
  try{
    const raw = localStorage.getItem(DB_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){ /* ignore */ }
  const fresh = buildDefaultDB();
  saveDB(fresh);
  return fresh;
}
function saveDB(db){
  try{ localStorage.setItem(DB_KEY, JSON.stringify(db)); }catch(e){ /* хранилище недоступно (например, файл открыт как вложение) */ }
  return db;
}
function resetDB(){
  const fresh = buildDefaultDB();
  saveDB(fresh);
  return fresh;
}
function addLog(level, text, detail){
  const db = getDB();
  db.logs.unshift({time: nowTime(), level, text, detail: detail||''});
  if(db.logs.length > 200) db.logs.length = 200;
  saveDB(db);
  if(window.OzonBot && OzonBot.pushLogLine) OzonBot.pushLogLine({time: nowTime(), level, text, detail: detail||''});
}

/* ---------- Авторизация (не блокирует прямой переход по страницам) ---------- */
function isAuthed(){ try{ return localStorage.getItem(AUTH_KEY) === '1'; }catch(e){ return false; } }
function setAuthed(v){ try{ localStorage.setItem(AUTH_KEY, v ? '1' : '0'); }catch(e){} }
