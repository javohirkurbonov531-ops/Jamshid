(function () {
  "use strict";

  const app = window.JamshidApp;
  const client = app && app.client;
  if (!document.getElementById("login-form")) return;

  let appointments = [];
  let paymentCodes = new Map();
  let realtimeChannel = null;

  function showNotice(message, isError) {
    const notice = document.getElementById("admin-notice");
    notice.textContent = message;
    notice.hidden = false;
    notice.classList.toggle("is-error", Boolean(isError));
  }

  function renderAppointments() {
    const container = document.getElementById("admin-queue");
    const empty = document.getElementById("admin-queue-empty");
    container.replaceChildren();
    const waiting = appointments.filter(function (row) { return row.status === "waiting"; });
    document.getElementById("admin-appointment-count").textContent = String(waiting.length);
    empty.hidden = appointments.length > 0;
    appointments.forEach(function (row, index) {
      const item = document.createElement("article");
      item.className = "admin-queue-row";
      const number = document.createElement("span");
      number.className = "admin-queue-row__number";
      number.textContent = String(index + 1).padStart(2, "0");
      const info = document.createElement("div");
      info.className = "admin-queue-row__info";
      const name = document.createElement("strong");
      name.textContent = row.name;
      const time = document.createElement("small");
      time.textContent = new Intl.DateTimeFormat(app.language === "ru" ? "ru-RU" : "uz-UZ", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" }).format(new Date(row.created_at));
      info.append(name, time);
      const service = document.createElement("span");
      service.className = "admin-queue-row__service";
      service.textContent = app.serviceLabel(row.service);
      if (paymentCodes.has(row.id)) {
        const code = document.createElement("span");
        code.className = "admin-queue-row__code";
        code.textContent = paymentCodes.get(row.id);
        code.title = app.t("paymentCode");
        info.appendChild(code);
      }
      item.append(number, info, service);
      if (row.status === "waiting" || row.status === "ready") {
        const actions = document.createElement("div");
        actions.className = "admin-row-actions";
        if (row.status === "waiting") {
          const done = document.createElement("button");
          done.type = "button";
          done.textContent = app.t("doneButton");
          done.addEventListener("click", function () { updateStatus(row.id, "ready"); });
          actions.appendChild(done);
        } else {
          const status = document.createElement("span");
          status.className = "admin-status-label";
          status.textContent = app.t("doneLabel");
          info.appendChild(status);
        }
        const paid = document.createElement("button");
        paid.type = "button";
        paid.textContent = app.t("paidButton");
        paid.title = app.t("confirmPaid");
        paid.addEventListener("click", function () {
          if (window.confirm(app.t("confirmPaid"))) updateStatus(row.id, "paid");
        });
        actions.appendChild(paid);
        item.appendChild(actions);
      } else {
        const status = document.createElement("span");
        status.className = "admin-status-label";
        status.textContent = app.t(row.status === "ready" ? "doneLabel" : "paidLabel");
        item.appendChild(status);
      }
      container.appendChild(item);
    });
  }

  async function loadAppointments() {
    if (!client) return;
    const results = await Promise.all([
      client.from("appointments").select("id,name,service,status,created_at").neq("status", "cancelled").order("created_at", { ascending: true }),
      client.rpc("admin_get_payment_codes")
    ]);
    if (results[0].error || results[1].error) {
      console.error("Could not load admin queue:", results[0].error || results[1].error);
      showNotice(app.t("adminError"), true);
      return;
    }
    appointments = results[0].data || [];
    paymentCodes = new Map((results[1].data || []).map(function (row) { return [row.appointment_id, row.payment_code]; }));
    renderAppointments();
  }

  async function updateStatus(id, status) {
    const result = await client.from("appointments").update({ status: status }).eq("id", id);
    if (result.error) {
      console.error("Could not update appointment:", result.error);
      showNotice(app.t("statusError"), true);
      return;
    }
    showNotice(status === "ready" ? app.t("doneLabel") : app.t("paidLabel"), false);
    await loadAppointments();
  }

  async function loadSettings() {
    const result = await client.from("shop_settings").select("is_open,card_number").eq("id", 1).single();
    if (result.error) {
      console.error("Could not load admin settings:", result.error);
      showNotice(app.t("adminError"), true);
      return;
    }
    app.setShopOpen(result.data.is_open);
    document.getElementById("card-number").value = result.data.card_number || "";
    updateToggleLabel();
  }

  function updateToggleLabel() {
    const button = document.getElementById("shop-toggle");
    button.textContent = app.isOpen ? app.t("closeShop") : app.t("openShop");
  }

  function startRealtime() {
    if (realtimeChannel) client.removeChannel(realtimeChannel);
    realtimeChannel = client.channel("admin-queue")
      .on("postgres_changes", { event: "*", schema: "public", table: "appointments" }, loadAppointments)
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "shop_settings" }, function (payload) {
        if (payload.new) {
          app.setShopOpen(payload.new.is_open);
          document.getElementById("card-number").value = payload.new.card_number || "";
          updateToggleLabel();
        }
      })
      .subscribe(function (status) {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") showNotice(app.t("adminError"), true);
      });
  }

  async function enterDashboard(user) {
    if (!user || !user.app_metadata || user.app_metadata.role !== "admin") {
      showNotice(app.t("notAdmin"), true);
      await client.auth.signOut();
      return;
    }
    document.getElementById("login-panel").hidden = true;
    document.getElementById("dashboard").hidden = false;
    document.getElementById("admin-notice").hidden = true;
    await Promise.all([loadAppointments(), loadSettings()]);
    startRealtime();
  }

  document.getElementById("login-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!client) {
      app.showMessage(document.getElementById("login-message"), app.t("configMissing"), false);
      return;
    }
    const button = document.getElementById("login-submit");
    const message = document.getElementById("login-message");
    button.disabled = true;
    message.hidden = true;
    const result = await client.auth.signInWithPassword({
      email: document.getElementById("admin-email").value.trim(),
      password: document.getElementById("admin-password").value
    });
    button.disabled = false;
    if (result.error) {
      console.error("Admin sign-in failed:", result.error);
      app.showMessage(message, app.t("loginError"), false);
      return;
    }
    await enterDashboard(result.data.user);
  });

  document.getElementById("logout-button").addEventListener("click", async function () {
    const result = await client.auth.signOut();
    if (result.error) {
      console.error("Could not sign out:", result.error);
      showNotice(app.t("adminError"), true);
      return;
    }
    if (realtimeChannel) await client.removeChannel(realtimeChannel);
    document.getElementById("dashboard").hidden = true;
    document.getElementById("login-panel").hidden = false;
  });

  document.getElementById("shop-toggle").addEventListener("click", async function () {
    const nextOpen = !app.isOpen;
    const result = await client.from("shop_settings").update({ is_open: nextOpen }).eq("id", 1);
    if (result.error) {
      console.error("Could not change shop status:", result.error);
      showNotice(app.t("adminError"), true);
      return;
    }
    app.setShopOpen(nextOpen);
    updateToggleLabel();
    showNotice(app.t(nextOpen ? "shopOpened" : "shopClosed"), false);
  });

  document.getElementById("clear-queue").addEventListener("click", async function () {
    if (!window.confirm(app.t("clearConfirm"))) return;
    const result = await client.from("appointments").delete().neq("id", "00000000-0000-0000-0000-000000000000");
    if (result.error) {
      console.error("Could not clear queue:", result.error);
      showNotice(app.t("adminError"), true);
      return;
    }
    appointments = [];
    renderAppointments();
    showNotice(app.t("queueCleared"), false);
  });

  document.getElementById("settings-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    const button = document.getElementById("save-settings");
    button.disabled = true;
    const result = await client.from("shop_settings").update({
      card_number: document.getElementById("card-number").value.trim()
    }).eq("id", 1);
    button.disabled = false;
    if (result.error) {
      console.error("Could not save settings:", result.error);
      app.showMessage(document.getElementById("settings-message"), app.t("adminError"), false);
      return;
    }
    app.showMessage(document.getElementById("settings-message"), app.t("settingsSaved"), true);
  });

  document.getElementById("add-client-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    const button = document.getElementById("add-client-submit");
    button.disabled = true;
    const result = await client.rpc("admin_add_booking", {
      p_name: document.getElementById("new-client-name").value.trim(),
      p_service: document.getElementById("new-client-service").value
    });
    button.disabled = false;
    if (result.error) {
      console.error("Could not add client:", result.error);
      showNotice(app.t("adminError"), true);
      return;
    }
    document.getElementById("add-client-form").reset();
    showNotice(app.t("clientAdded"), false);
    await loadAppointments();
  });

  window.addEventListener("jamshid:language", function () {
    renderAppointments();
    updateToggleLabel();
  });

  if (!client) {
    const submit = document.getElementById("login-submit");
    submit.disabled = true;
    app.showMessage(document.getElementById("login-message"), app.t("configMissing"), false);
  } else {
    client.auth.getSession().then(function (result) {
      if (result.error) {
        console.error("Could not restore admin session:", result.error);
        return;
      }
      if (result.data.session) enterDashboard(result.data.session.user);
    });
  }
}());
