/* ============================================================
   RUMO — общая локальная база (мок).
   Подключается через <script src="assets/js/data.js"> на КАЖДОЙ
   странице обычным тегом — работает и при открытии файла
   напрямую в браузере (file://), без сервера и без fetch().
   ============================================================ */
window.RUMO_DATA = {

  users: {
    u1: { id:"u1", name:"Иванов Константин Сергеевич", phone:"+7 913 000-11-22", email:"ivanov.ks@example.com", segment:"Постоянный", segmentTone:"teal", lastVisit:"12.08.2026", ltv:"39 450 ₽", cars:["c1","c2"] },
    u2: { id:"u2", name:"Петров Андрей Викторович", phone:"+7 913 222-33-44", email:"petrov.av@example.com", segment:"Новый", segmentTone:"blue", lastVisit:"—", ltv:"0 ₽", cars:["c3"] },
    u3: { id:"u3", name:"Сидоров Максим Алексеевич", phone:"+7 913 555-66-77", email:"sidorov.ma@example.com", segment:"Давно не был", segmentTone:"amber", lastVisit:"02.12.2025", ltv:"54 200 ₽", cars:["c4"] }
  },

  cars: {
    c1: { id:"c1", owner:"u1", make:"Toyota", model:"Camry", plate:"А 123 АА 55", vin:"JTNBE46K903123456", year:2019, mileage:84320, health:62, status:"attention", statusLabel:"Требует внимания", nextToKm:2300, nextToDate:"15.10.2026", openRecs:3 },
    c2: { id:"c2", owner:"u1", make:"Lexus", model:"RX 300", plate:"В 456 ВВ 55", vin:"JTJHY00W504111222", year:2021, mileage:62150, health:96, status:"ok", statusLabel:"Норма", nextToKm:7850, nextToDate:"01.02.2027", openRecs:0 },
    c3: { id:"c3", owner:"u2", make:"Kia", model:"Sportage", plate:"В 234 ВВ 55", vin:"KNAPC814MG5001122", year:2020, mileage:51200, health:80, status:"soon", statusLabel:"Рекомендуется", nextToKm:800, nextToDate:"05.09.2026", openRecs:1 },
    c4: { id:"c4", owner:"u3", make:"BMW", model:"X5", plate:"С 345 СС 55", vin:"WBAKV81050C654321", year:2018, mileage:98700, health:48, status:"attention", statusLabel:"Требует внимания", nextToKm:300, nextToDate:"28.08.2026", openRecs:2 }
  },

  mechanics: {
    m1: { id:"m1", name:"Петров И.И.", role:"Мастер-консультант" },
    m2: { id:"m2", name:"Сидоренко О.П.", role:"Механик" }
  },

  visits: {
    v1:      { id:"v1", car:"c1", date:"12.08.2026", mileage:84320, order:"00012345", reason:"ТО", total:18450,
               works:[["Замена моторного масла",1600],["Масляный фильтр",650],["Воздушный фильтр",950],["Диагностика подвески",1200]],
               parts:[["Масло моторное 5W-30",4600],["Фильтр масляный",450],["Фильтр воздушный",1000]],
               media:[{t:"photo",label:"Подвеска — до"},{t:"video",label:"Тормозная система"}] },
    v_h2:    { id:"v_h2", car:"c1", date:"20.05.2026", mileage:78900, order:"00011980", reason:"Диагностика подвески", total:12300, works:[["Диагностика подвески",12300]], parts:[], media:[] },
    v_h3:    { id:"v_h3", car:"c1", date:"18.02.2026", mileage:74500, order:"00011420", reason:"ТО", total:8700, works:[["ТО, замена масла",8700]], parts:[], media:[] },
    v_h4:    { id:"v_h4", car:"c1", date:"10.11.2025", mileage:69200, order:"00010877", reason:"ТО", total:17800, works:[["ТО",17800]], parts:[], media:[] },
    v_today1:{ id:"v_today1", car:"c1", date:"18.08.2026", time:"09:00", mileage:84500, order:"00012410", reason:"Диагностика", status:"в работе", mechanic:"m1" },
    v_today2:{ id:"v_today2", car:"c3", date:"18.08.2026", time:"10:30", mileage:51200, order:"00012411", reason:"ТО", status:"в работе", mechanic:"m1" },
    v_today3:{ id:"v_today3", car:"c4", date:"18.08.2026", time:"12:30", mileage:98700, order:"00012412", reason:"Ремонт подвески", status:"в работе", mechanic:"m1" },
    v_today4:{ id:"v_today4", car:"c1", date:"18.08.2026", time:"14:00", mileage:84500, order:"00012413", reason:"ТО", status:"запись", mechanic:"m1" }
  },

  diagnosticNodes: {
    c1: [
      { id:"n1", name:"Передние тормозные колодки", status:"attention", label:"Требует внимания", comment:"Остаток 2 мм. Рекомендуем заменить в ближайшее время." },
      { id:"n2", name:"Передние тормозные диски", status:"soon", label:"Рекомендуется", comment:"Износ выше среднего" },
      { id:"n3", name:"Задние тормозные колодки", status:"ok", label:"Норма", comment:"" },
      { id:"n4", name:"Подвеска передняя", status:"soon", label:"Рекомендуется", comment:"Стук стоек стабилизатора" },
      { id:"n5", name:"Амортизаторы", status:"ok", label:"Норма", comment:"" },
      { id:"n6", name:"Рулевое управление", status:"ok", label:"Норма", comment:"" }
    ]
  },

  recommendations: {
    r1:{ id:"r1", car:"c1", node:"Передние тормозные колодки", title:"Замена передних тормозных колодок", status:"attention", label:"Требует внимания", desc:"Остаток 2 мм, рекомендуем заменить в ближайшее время.", byDate:"18.09.2026", byKm:86320, sent:true, confirmed:true },
    r2:{ id:"r2", car:"c1", node:"Передние тормозные диски", title:"Замена тормозных дисков", status:"soon", label:"Рекомендуется", desc:"Износ дисков выше среднего, замена желательна в течение 2000 км.", byDate:null, byKm:86320, sent:true, confirmed:true },
    r3:{ id:"r3", car:"c1", node:"Дроссельная заслонка", title:"Чистка дроссельной заслонки", status:"info", label:"Информация", desc:"Плановая чистка для стабильной работы двигателя.", byDate:null, byKm:null, sent:true, confirmed:false },
    r4:{ id:"r4", car:"c3", node:"Подвеска передняя", title:"Проверка подвески", status:"soon", label:"Рекомендуется", desc:"Требуется проверка после результатов диагностики.", byDate:"05.09.2026", byKm:52000, sent:true, confirmed:false },
    r5:{ id:"r5", car:"c4", node:"Тормозные диски", title:"Замена тормозных дисков", status:"soon", label:"Рекомендуется", desc:"Плановая замена по пробегу.", byDate:"01.09.2026", byKm:99000, sent:true, confirmed:true }
  },

  appointments: [
    { id:"a1", car:"c3", client:"u2", time:"18.08.2026 · 14:00", reason:"Диагностика" },
    { id:"a2", car:"c4", client:"u3", time:"18.08.2026 · 16:00", reason:"ТО" }
  ],

  notifications: [
    { id:"not1", type:"to", title:"Скоро плановое ТО", body:"Toyota Camry — через 2 300 км или 15 октября 2026", date:"18.08.2026" },
    { id:"not2", type:"rec", title:"Новая рекомендация", body:"Toyota Camry — требует внимания: тормозные колодки", date:"12.08.2026", ref:"r1" },
    { id:"not3", type:"promo", title:"Акция на диагностику подвески", body:"Скидка 15% до конца месяца", date:"10.08.2026" }
  ],

  promotions: [
    { id:"promo1", title:"Диагностика подвески со скидкой 15%", desc:"Действует при записи через приложение до 31.08.2026" },
    { id:"promo2", title:"Бесплатная проверка тормозной системы", desc:"При замене масла, до 15.09.2026" }
  ],

  communications: {
    u1: [ { ch:"sms", dir:"out", date:"12.08.2026 18:05", text:"Ваш автомобиль готов, итог 18 450 ₽" } ],
    u3: [ { ch:"whatsapp", dir:"out", date:"16.08.2026 10:00", text:"Напоминаем о плановом ТО для BMW X5" } ]
  },

  mailings: [
    { id:"ml1", title:"Осенняя проверка подвески", segment:"Давно не были", date:"10.08.2026", open:42, click:11, status:"Отправлено" },
    { id:"ml2", title:"Напоминание о ТО", segment:"Все клиенты", date:"17.08.2026", open:55, click:20, status:"Отправлено" }
  ],

  segments: [
    { id:"seg1", name:"Постоянные клиенты", criteria:"3+ визита за год", count:1 },
    { id:"seg2", name:"Давно не были", criteria:"нет визитов 6+ месяцев", count:1 },
    { id:"seg3", name:"Новые клиенты", criteria:"0 визитов, есть запись", count:1 }
  ],

  dashboardToday: { attention:5, matching:3, unfulfilled:4, longGone:2, newAppointments:1, newDiagnostics:3 },

  analytics: {
    revenue:[540000,612000,588000,701000,665000,812400],
    months:["Мар","Апр","Май","Июн","Июл","Авг"],
    avgCheck:17660, visits:46, recConversion:34, returning:61
  }
};
