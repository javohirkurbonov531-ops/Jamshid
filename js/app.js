(function () {
  "use strict";

  const translations = {
    uz: {
      pageTitle: "Jamshid Sartaroshxonasi — Sartaroshxona", adminPageTitle: "Usta paneli — Jamshid Sartaroshxonasi",
      heroImageAlt: "Sartaroshxonada soch turmagi", queueAria: "Jonli navbat ro'yxati", quickActions: "Tezkor amallar",
      topline: "ANIQLIK. USLUB. O'ZINGIZGA ISHONCH.", navQueue: "Navbat", navPrices: "Narxlar", navContacts: "Manzil",
      statusLoading: "Holat tekshirilmoqda", statusOpen: "Ochiq", statusClosed: "Yopiq", currency: "so'm",
      statusSetup: "Sozlanmagan", statusUnknown: "Noma'lum",
      heroEyebrow: "SIZNING USLUBINGIZ — BIZNING ISHIMIZ", heroTitle: "O'zingizga<br><span>yarashadigan</span><br>uslub.",
      heroDescription: "Har bir detal muhim. Ustalik bilan qilingan soch turmagi va chinakam e'tibor — aynan siz uchun.",
      heroBook: "Navbatga yozilish", callUs: "Qo'ng'iroq qiling", heroProof: "Ustalik, aniqlik va yaxshi kayfiyat",
      badgeTop: "SIZNING", badgeBottom: "USTANGIZ", heroCaption: "YAXSHI USLUB SHU YERDAN BOSHLANADI",
      queueEyebrow: "REAL VAQTDA", queueTitle: "Jonli navbat", peopleWaiting: "kishi kutmoqda",
      liveQueue: "Navbat holati", liveUpdating: "Yangilanmoqda…", queueEmpty: "Hozircha navbatda hech kim yo'q. Birinchi bo'lib yoziling.",
      queueOffline: "Hozircha oflayn",
      queueRefresh: "Ma'lumotlar avtomatik yangilanadi", bookingEyebrow: "O'RNINGIZNI BAND QILING", bookingTitle: "Navbat olish",
      nameLabel: "Ismingiz", serviceLabel: "Xizmatni tanlang", submitBooking: "Navbatga yozilish",
      noAccount: "Ro'yxatdan o'tish shart emas. Navbat bepul.", bookingClosed: "Salon yopiq. Hozircha navbatga yozilish mumkin emas.",
      configMissing: "Sayt Supabase bilan sozlanmagan. Usta bilan bog'laning: +998 94 418-89-98.",
      networkError: "Ma'lumotni yuklab bo'lmadi. Internetni tekshiring yoki +998 94 418-89-98 raqamiga qo'ng'iroq qiling.",
      nameRequired: "Ismingizni kiriting.", bookingSuccess: "Navbatga muvaffaqiyatli yozildingiz!",
      bookingPosition: "Navbatdagi o'rningiz", paymentCard: "To'lov uchun karta", paymentCode: "O'tkazma izohiga shu kodni yozing",
      cardNotSet: "To'lov kartasi hali kiritilmagan. To'lovdan oldin ustaga qo'ng'iroq qiling.",
      cancelBooking: "Navbatimni bekor qilish", cancelConfirm: "Navbatingizni bekor qilmoqchimisiz?",
      cancelDone: "Navbatingiz bekor qilindi.", cancelError: "Bekor qilib bo'lmadi. Ustaga qo'ng'iroq qiling: +998 94 418-89-98.",
      pricesEyebrow: "USTALIK BILAN, OQILONA NARXDA", pricesTitle: "Xizmatlar va narxlar",
      pricesNote: "Sifatli parvarish va sizga mos uslub. Narxlar so'mda.",
      priceModern: "Zamonaviy soch turmagi", priceAdult: "Kattalar", priceChildModern: "Bolalar",
      priceSimple: "Oddiy soch turmagi", priceWashOnce: "1 marta yuvish va soch olish",
      priceWashTwice: "2 marta yuvish va soch olish", priceBeard: "Soqol", priceEdge: "Kontur",
      priceChild: "Bolalar soch turmagi", priceFace: "Yuz tozalash",
      priceOther: "Keratin, piling, zalomlar va boshqalar", byAgreement: "Kelishilgan holda",
      visitEyebrow: "SIZNI KUTAMIZ", visitTitle: "Yangi uslubingiz<br>bir qadam narida.",
      visitDescription: "Qo'ng'iroq qiling yoki xaritadan yo'l toping — qolganini bizga qo'ying.",
      callButton: "Qo'ng'iroq qilish", mapButton: "Xaritani ochish", footerLine: "Yaxshi ko'rinish — bu o'zingizga bo'lgan hurmat.",
      adminLink: "Usta uchun kirish", dockCall: "Qo'ng'iroq", dockMap: "Xarita", dockBook: "Navbat olish",
      backToSite: "Saytga qaytish", adminEyebrow: "FAQAT USTA UCHUN", adminTitle: "Boshqaruv paneli",
      adminIntro: "Navbatni boshqarish uchun hisobingizga kiring.", emailLabel: "Elektron pochta", passwordLabel: "Parol",
      loginButton: "Kirish", logoutButton: "Chiqish", adminPeople: " ta mijoz navbatda",
      closeShop: "Salon yopiq", openShop: "Salonni ochish", clearQueue: "Navbatni tozalash",
      clearConfirm: "Barcha navbat yozuvlarini o'chirib tashlaysizmi? Bu amalni qaytarib bo'lmaydi.",
      adminQueueTitle: "Joriy navbat", adminQueueEmpty: "Navbat hozircha bo'sh.",
      settingsTitle: "Sozlamalar", phoneLabel: "Telefon raqami", cardLabel: "To'lov kartasi raqami",
      saveSettings: "Sozlamalarni saqlash", addClientTitle: "Mijoz qo'shish",
      addClientButton: "Navbatga qo'shish", doneButton: "Tayyor", paidButton: "To'landi",
      paidLabel: "To'landi", doneLabel: "Tayyor", waitingLabel: "Kutilmoqda",
      loginError: "Kirish amalga oshmadi. Email va parolni tekshiring.",
      notAdmin: "Bu hisobda usta huquqi yo'q. Administrator hisobidan kiring.",
      adminError: "Amal bajarilmadi. Internetni tekshiring yoki +998 94 418-89-98 raqamiga qo'ng'iroq qiling.",
      settingsSaved: "Sozlamalar saqlandi.", clientAdded: "Mijoz navbatga qo'shildi.",
      queueCleared: "Navbat tozalandi.", shopOpened: "Salon ochildi.", shopClosed: "Salon yopildi.",
      confirmPaid: "To'lovni ustaga tasdiqlatganingizdan keyingina belgilang.",
      statusError: "Holatni o'zgartirib bo'lmadi. Qayta urinib ko'ring."
    },
    ru: {
      pageTitle: "Jamshid Sartaroshxonasi — Барбершоп", adminPageTitle: "Панель мастера — Jamshid Sartaroshxonasi",
      heroImageAlt: "Стрижка в барбершопе", queueAria: "Список живой очереди", quickActions: "Быстрые действия",
      topline: "ТОЧНОСТЬ. СТИЛЬ. УВЕРЕННОСТЬ В СЕБЕ.", navQueue: "Очередь", navPrices: "Цены", navContacts: "Контакты",
      statusLoading: "Проверяем статус", statusOpen: "Открыто", statusClosed: "Закрыто", currency: "сум",
      statusSetup: "Не настроено", statusUnknown: "Неизвестно",
      heroEyebrow: "ВАШ СТИЛЬ — НАША РАБОТА", heroTitle: "Стиль,<br>который<br><span>подходит вам.</span>",
      heroDescription: "Важна каждая деталь. Мастерская стрижка и настоящее внимание — именно для вас.",
      heroBook: "Записаться в очередь", callUs: "Позвоните нам", heroProof: "Мастерство, точность и хорошее настроение",
      badgeTop: "ВАШ", badgeBottom: "МАСТЕР", heroCaption: "ХОРОШИЙ СТИЛЬ НАЧИНАЕТСЯ ЗДЕСЬ",
      queueEyebrow: "В РЕАЛЬНОМ ВРЕМЕНИ", queueTitle: "Живая очередь", peopleWaiting: "чел. ожидают",
      liveQueue: "Состояние очереди", liveUpdating: "Обновление…", queueEmpty: "Пока очередь свободна. Запишитесь первым.",
      queueOffline: "Нет связи",
      queueRefresh: "Данные обновляются автоматически", bookingEyebrow: "ЗАБРОНИРУЙТЕ МЕСТО", bookingTitle: "Взять очередь",
      nameLabel: "Ваше имя", serviceLabel: "Выберите услугу", submitBooking: "Записаться в очередь",
      noAccount: "Регистрация не нужна. Запись бесплатная.", bookingClosed: "Салон закрыт. Сейчас записаться нельзя.",
      configMissing: "Сайт не подключён к Supabase. Свяжитесь с мастером: +998 94 418-89-98.",
      networkError: "Не удалось загрузить данные. Проверьте интернет или позвоните: +998 94 418-89-98.",
      nameRequired: "Введите ваше имя.", bookingSuccess: "Вы успешно записаны в очередь!",
      bookingPosition: "Ваш номер в очереди", paymentCard: "Карта для оплаты", paymentCode: "Укажите этот код в комментарии к переводу",
      cardNotSet: "Номер карты ещё не добавлен. Перед оплатой позвоните мастеру.",
      cancelBooking: "Отменить мою запись", cancelConfirm: "Вы хотите отменить свою запись?",
      cancelDone: "Ваша запись отменена.", cancelError: "Не удалось отменить запись. Позвоните мастеру: +998 94 418-89-98.",
      pricesEyebrow: "МАСТЕРСТВО ПО ЧЕСТНОЙ ЦЕНЕ", pricesTitle: "Услуги и цены",
      pricesNote: "Качественный уход и стиль, который подходит именно вам. Цены в сумах.",
      priceModern: "Современная стрижка", priceAdult: "Взрослые", priceChildModern: "Дети",
      priceSimple: "Простая стрижка", priceWashOnce: "Помыть 1 раз и стричь",
      priceWashTwice: "Помыть 2 раза и стричь", priceBeard: "Борода", priceEdge: "Окантовка",
      priceChild: "Детская стрижка", priceFace: "Чистка лица",
      priceOther: "Кератин, пилинг, заломы и прочее", byAgreement: "По договорённости",
      visitEyebrow: "БУДЕМ РАДЫ ВАС ВИДЕТЬ", visitTitle: "Ваш новый стиль<br>уже рядом.",
      visitDescription: "Позвоните или проложите маршрут на карте — остальное мы берём на себя.",
      callButton: "Позвонить", mapButton: "Открыть карту", footerLine: "Хорошо выглядеть — значит уважать себя.",
      adminLink: "Вход для мастера", dockCall: "Позвонить", dockMap: "Карта", dockBook: "Взять очередь",
      backToSite: "Вернуться на сайт", adminEyebrow: "ТОЛЬКО ДЛЯ МАСТЕРА", adminTitle: "Панель управления",
      adminIntro: "Войдите в аккаунт, чтобы управлять очередью.", emailLabel: "Электронная почта", passwordLabel: "Пароль",
      loginButton: "Войти", logoutButton: "Выйти", adminPeople: " клиентов в очереди",
      closeShop: "Закрыть салон", openShop: "Открыть салон", clearQueue: "Очистить очередь",
      clearConfirm: "Удалить все записи очереди? Это действие нельзя отменить.",
      adminQueueTitle: "Текущая очередь", adminQueueEmpty: "Очередь пока пуста.",
      settingsTitle: "Настройки", phoneLabel: "Номер телефона", cardLabel: "Номер карты для оплаты",
      saveSettings: "Сохранить настройки", addClientTitle: "Добавить клиента",
      addClientButton: "Добавить в очередь", doneButton: "Готово", paidButton: "Оплачено",
      paidLabel: "Оплачено", doneLabel: "Готово", waitingLabel: "Ожидает",
      loginError: "Не удалось войти. Проверьте email и пароль.",
      notAdmin: "У этой учётной записи нет прав мастера. Войдите в аккаунт администратора.",
      adminError: "Не удалось выполнить действие. Проверьте интернет или позвоните: +998 94 418-89-98.",
      settingsSaved: "Настройки сохранены.", clientAdded: "Клиент добавлен в очередь.",
      queueCleared: "Очередь очищена.", shopOpened: "Салон открыт.", shopClosed: "Салон закрыт.",
      confirmPaid: "Отметьте оплату только после подтверждения мастером.",
      statusError: "Не удалось изменить статус. Попробуйте ещё раз."
    }
  };

  const services = [
    { id: "modern_adult", uz: "Zamonaviy soch turmagi — kattalar · 100 000 so'm", ru: "Современная стрижка — взрослые · 100 000 сум" },
    { id: "modern_child", uz: "Zamonaviy soch turmagi — bolalar · 80 000 so'm", ru: "Современная стрижка — дети · 80 000 сум" },
    { id: "simple", uz: "Oddiy soch turmagi · 50 000 so'm", ru: "Простая стрижка · 50 000 сум" },
    { id: "wash_once", uz: "1 marta yuvish va soch olish · 60 000 so'm", ru: "Помыть 1 раз и стричь · 60 000 сум" },
    { id: "wash_twice", uz: "2 marta yuvish va soch olish · 70 000 so'm", ru: "Помыть 2 раза и стричь · 70 000 сум" },
    { id: "beard", uz: "Soqol · 30 000 so'm", ru: "Борода · 30 000 сум" },
    { id: "edge", uz: "Kontur · 30 000 so'm", ru: "Окантовка · 30 000 сум" },
    { id: "child", uz: "Bolalar soch turmagi · 40 000 so'm", ru: "Детская стрижка · 40 000 сум" },
    { id: "face", uz: "Yuz tozalash · 50 000 so'm", ru: "Чистка лица · 50 000 сум" },
    { id: "other", uz: "Keratin, piling, zalomlar va boshqalar · kelishiladi", ru: "Кератин, пилинг, заломы и прочее · по договорённости" }
  ];

  let language = localStorage.getItem("jamshid-language") === "ru" ? "ru" : "uz";
  let supabaseClient = null;
  let isOpen = false;
  let statusKnown = false;
  let statusFailed = false;
  let bookingAvailable = false;

  function t(key) {
    return translations[language][key] || translations.uz[key] || key;
  }

  function serviceLabel(id) {
    const service = services.find(function (item) { return item.id === id; });
    return service ? service[language] : id;
  }

  function setLanguage(nextLanguage) {
    if (!translations[nextLanguage]) return;
    language = nextLanguage;
    localStorage.setItem("jamshid-language", language);
    document.documentElement.lang = language;
    document.title = t(document.getElementById("login-form") ? "adminPageTitle" : "pageTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.dataset.i18n;
      if (translations[language][key]) element.innerHTML = translations[language][key];
    });
    document.querySelectorAll("[data-language]").forEach(function (button) {
      const active = button.dataset.language === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderServiceOptions();
    const heroVisual = document.querySelector(".hero__visual");
    if (heroVisual) heroVisual.setAttribute("aria-label", t("heroImageAlt"));
    const queueList = document.getElementById("queue-list");
    if (queueList) queueList.setAttribute("aria-label", t("queueAria"));
    const mobileDock = document.querySelector(".mobile-dock");
    if (mobileDock) mobileDock.setAttribute("aria-label", t("quickActions"));
    const nameInput = document.getElementById("client-name");
    if (nameInput) nameInput.placeholder = language === "ru" ? "Например, Азизбек" : "Masalan, Azizbek";
    const updated = document.getElementById("queue-updated");
    if (updated && updated.dataset.state === "offline") updated.textContent = t("queueOffline");
    window.dispatchEvent(new CustomEvent("jamshid:language", { detail: { language: language } }));
    updateBookingAvailability();
    updateStatus();
  }

  function renderServiceOptions() {
    document.querySelectorAll("select[name='service'], #new-client-service").forEach(function (select) {
      const selected = select.value;
      select.replaceChildren();
      services.forEach(function (service) {
        const option = document.createElement("option");
        option.value = service.id;
        option.textContent = service[language];
        select.appendChild(option);
      });
      if (selected && services.some(function (service) { return service.id === selected; })) select.value = selected;
    });
  }

  function showMessage(element, message, success) {
    if (!element) return;
    element.textContent = message;
    element.hidden = false;
    element.classList.toggle("is-success", Boolean(success));
  }

  function configureSupabase() {
    const config = window.JAMSHID_CONFIG || {};
    if (!window.supabase || !config.supabaseUrl || !config.supabaseAnonKey) return null;
    try {
      return window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
    } catch (error) {
      console.error("Supabase configuration error:", error);
      return null;
    }
  }

  function setShopOpen(value) {
    isOpen = Boolean(value);
    statusKnown = true;
    statusFailed = false;
    updateStatus();
    updateBookingAvailability();
  }

  function updateStatus() {
    const status = document.getElementById("shop-status");
    const label = document.getElementById("shop-status-label");
    if (status && label) {
      status.classList.toggle("is-open", isOpen);
      status.classList.toggle("is-closed", statusKnown && !isOpen);
      status.classList.toggle("is-loading", !statusKnown && !statusFailed);
      status.classList.toggle("is-unknown", !statusKnown && statusFailed);
      label.textContent = !supabaseClient ? t("statusSetup") : statusKnown ? t(isOpen ? "statusOpen" : "statusClosed") : t(statusFailed ? "statusUnknown" : "statusLoading");
    }
    const adminStatus = document.getElementById("admin-status");
    const adminLabel = document.getElementById("admin-status-label");
    if (adminStatus && adminLabel) {
      adminStatus.classList.toggle("is-open", isOpen);
      adminStatus.classList.toggle("is-closed", statusKnown && !isOpen);
      adminStatus.classList.toggle("is-loading", !statusKnown && !statusFailed);
      adminStatus.classList.toggle("is-unknown", !statusKnown && statusFailed);
      adminLabel.textContent = !supabaseClient ? t("statusSetup") : statusKnown ? t(isOpen ? "statusOpen" : "statusClosed") : t(statusFailed ? "statusUnknown" : "statusLoading");
    }
  }

  function updateBookingAvailability() {
    const submit = document.getElementById("booking-submit");
    const select = document.getElementById("service-select");
    const message = document.getElementById("booking-message");
    bookingAvailable = Boolean(supabaseClient && isOpen);
    if (!submit) return;
    const canBook = Boolean(supabaseClient && isOpen);
    submit.disabled = !canBook;
    if (select) select.disabled = !canBook;
    if (!supabaseClient) {
      showMessage(message, t("configMissing"), false);
    } else if (!isOpen) {
      showMessage(message, t("bookingClosed"), false);
    } else if (message && (message.textContent === t("bookingClosed") || message.textContent === t("configMissing"))) {
      message.hidden = true;
    }
  }

  function getDeviceKey() {
    let key = localStorage.getItem("jamshid-device-key");
    if (!key) {
      key = window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (char) {
          const random = Math.random() * 16 | 0;
          return (char === "x" ? random : (random & 3 | 8)).toString(16);
        });
      localStorage.setItem("jamshid-device-key", key);
    }
    return key;
  }

  function renderPublicQueue(rows) {
    const list = document.getElementById("queue-list");
    if (!list) return;
    list.replaceChildren();
    rows.forEach(function (row, index) {
      const item = document.createElement("li");
      item.className = "queue-item";
      const number = document.createElement("span");
      number.className = "queue-item__number";
      number.textContent = String(index + 1).padStart(2, "0");
      const name = document.createElement("strong");
      name.className = "queue-item__name";
      name.textContent = row.name;
      const service = document.createElement("span");
      service.className = "queue-item__service";
      service.textContent = serviceLabel(row.service);
      item.append(number, name, service);
      list.appendChild(item);
    });
    const count = document.getElementById("queue-count");
    const empty = document.getElementById("queue-empty");
    const message = document.getElementById("queue-message");
    if (count) count.textContent = String(rows.length);
    if (empty) empty.hidden = rows.length > 0;
    if (message) message.hidden = true;
    const updated = document.getElementById("queue-updated");
    if (updated) {
      delete updated.dataset.state;
      updated.textContent = new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "uz-UZ", { hour: "2-digit", minute: "2-digit" }).format(new Date());
    }
  }

  function setQueueOffline() {
    const updated = document.getElementById("queue-updated");
    if (!updated) return;
    updated.dataset.state = "offline";
    updated.textContent = t("queueOffline");
  }

  async function loadPublicState() {
    if (!supabaseClient) {
      statusFailed = true;
      updateStatus();
      updateBookingAvailability();
      showMessage(document.getElementById("queue-message"), t("configMissing"), false);
      setQueueOffline();
      return;
    }
    const settingsResult = await supabaseClient.from("shop_settings").select("is_open").eq("id", 1).single();
    if (settingsResult.error) {
      console.error("Could not load shop settings:", settingsResult.error);
      statusFailed = true;
      updateStatus();
      showMessage(document.getElementById("queue-message"), t("networkError"), false);
      setQueueOffline();
      return;
    }
    setShopOpen(settingsResult.data.is_open);
    await loadQueue();
    supabaseClient.channel("public-queue")
      .on("postgres_changes", { event: "*", schema: "public", table: "appointments" }, function () { loadQueue(); })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "shop_settings" }, function (payload) {
        if (payload.new) setShopOpen(payload.new.is_open);
      })
      .subscribe(function (status) {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          showMessage(document.getElementById("queue-message"), t("networkError"), false);
        }
      });
  }

  async function loadQueue() {
    if (!supabaseClient) return;
    const result = await supabaseClient.from("appointments").select("id,name,service,created_at").eq("status", "waiting").order("created_at", { ascending: true });
    if (result.error) {
      console.error("Could not load queue:", result.error);
      showMessage(document.getElementById("queue-message"), t("networkError"), false);
      setQueueOffline();
      return;
    }
    renderPublicQueue(result.data || []);
  }

  function renderBookingResult(result) {
    const box = document.getElementById("booking-result");
    const position = result.queue_position || 1;
    box.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = t("bookingSuccess");
    const place = document.createElement("span");
    place.textContent = t("bookingPosition") + ": " + position;
    box.append(title, place);
    if (result.card_number) {
      const cardTitle = document.createElement("span");
      cardTitle.textContent = t("paymentCard") + ": ";
      const card = document.createElement("strong");
      card.textContent = result.card_number;
      box.append(document.createElement("br"), cardTitle, card);
    } else {
      const cardWarning = document.createElement("span");
      cardWarning.textContent = t("cardNotSet");
      box.append(document.createElement("br"), cardWarning);
    }
    const codeText = document.createElement("span");
    codeText.textContent = t("paymentCode") + ": ";
    const code = document.createElement("span");
    code.className = "booking-result__code";
    code.textContent = result.payment_code;
    box.append(document.createElement("br"), codeText, code);
    if (supabaseClient) {
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "booking-result__cancel";
      cancel.textContent = t("cancelBooking");
      cancel.addEventListener("click", async function () {
        if (!window.confirm(t("cancelConfirm"))) return;
        cancel.disabled = true;
        const response = await supabaseClient.rpc("cancel_booking", {
          p_appointment_id: result.appointment_id,
          p_cancel_token: result.cancel_token
        });
        if (response.error || !response.data) {
          console.error("Could not cancel booking:", response.error || "Booking cannot be cancelled");
          showMessage(document.getElementById("booking-message"), t("cancelError"), false);
          cancel.disabled = false;
          return;
        }
        localStorage.removeItem("jamshid-last-booking");
        box.hidden = true;
        showMessage(document.getElementById("booking-message"), t("cancelDone"), true);
        document.getElementById("booking-submit").disabled = !bookingAvailable;
        await loadQueue();
      });
      box.append(document.createElement("br"), cancel);
    }
    box.hidden = false;
    localStorage.setItem("jamshid-last-booking", JSON.stringify({
      appointment_id: result.appointment_id,
      cancel_token: result.cancel_token,
      payment_code: result.payment_code,
      card_number: result.card_number,
      queue_position: result.queue_position
    }));
  }

  function initBookingForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;
    const savedBooking = localStorage.getItem("jamshid-last-booking");
    if (savedBooking) {
      try {
        const stored = JSON.parse(savedBooking);
        if (stored.appointment_id && stored.cancel_token) {
          renderBookingResult(stored);
          document.getElementById("booking-submit").disabled = true;
        }
      } catch (error) {
        localStorage.removeItem("jamshid-last-booking");
      }
    }
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!bookingAvailable) return;
      const name = document.getElementById("client-name").value.trim();
      const service = document.getElementById("service-select").value;
      const message = document.getElementById("booking-message");
      if (!name) {
        showMessage(message, t("nameRequired"), false);
        return;
      }
      const button = document.getElementById("booking-submit");
      button.disabled = true;
      message.hidden = true;
      const response = await supabaseClient.rpc("create_booking", {
        p_name: name,
        p_service: service,
        p_device_key: getDeviceKey()
      });
      if (response.error) {
        console.error("Could not create booking:", response.error);
        const detail = response.error.message || "";
        let errorMessage = t("networkError");
        if (detail.indexOf("already has an active booking") !== -1) errorMessage = language === "ru" ? "С этого устройства уже есть активная запись. Отмените её или дождитесь завершения." : "Bu qurilmadan faol navbat mavjud. Avval uni bekor qiling yoki navbat tugashini kuting.";
        else if (detail.indexOf("shop is closed") !== -1) errorMessage = t("bookingClosed");
        else if (detail.indexOf("Invalid name") !== -1) errorMessage = t("nameRequired");
        showMessage(message, errorMessage, false);
        button.disabled = !bookingAvailable;
        return;
      }
      const booking = response.data;
      renderBookingResult(booking);
      showMessage(message, t("bookingSuccess"), true);
      form.reset();
      await loadQueue();
    });
  }

  function init() {
    document.getElementById("year").textContent = String(new Date().getFullYear());
    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.addEventListener("click", function () { setLanguage(button.dataset.language); });
    });
    renderServiceOptions();
    setLanguage(language);
    supabaseClient = configureSupabase();
    statusFailed = !supabaseClient;
    updateStatus();
    bookingAvailable = Boolean(supabaseClient && isOpen);
    initBookingForm();
    if (document.getElementById("queue-list")) loadPublicState();
    window.JamshidApp = {
      client: supabaseClient,
      t: t,
      setLanguage: setLanguage,
      serviceLabel: serviceLabel,
      setShopOpen: setShopOpen,
      get isOpen() { return isOpen; },
      get language() { return language; },
      get services() { return services.slice(); },
      showMessage: showMessage
    };
  }

  init();
}());
