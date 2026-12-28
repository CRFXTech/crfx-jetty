/* CRFX Console — Router, Flow Stepper, Modal/Drawer Engine & 165-Item Audit Drawer */
window.CRFX = (function () {
  const D = window.CRFX_DATA;
  const screens = {};
  const state = {
    route: "dashboard",
    sub: "",
    flowTrack: "onboarding",
    flowIndex: 0,
    presence: "online", // online | away | offline (#42)
    sampleMode: true,
    impersonating: false,
    inboxConvId: "c1",
    inboxView: "all",
    inboxUnreplied: false,
    inboxSort: "newest",
    inboxDetailOpen: true,
    inboxNoteMode: false,
    selectedTplIdx: 0,
    selectedWfNode: "n2",
    selectedAgentId: "a1",
    checklistDone: { 1: true, 2: true, 5: true, 6: true }
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getFn(id) {
    return D.functions.find((f) => f.id === id) || { id, name: "未定義", status: "missing", sec: "", route: "dashboard", sub: "" };
  }

  function statusDot(status, labelOverride) {
    const m = D.statusMeta[status] || D.statusMeta.missing;
    const text = labelOverride || m.label;
    return `<span class="status-inline"><span class="status-dot ${m.cls}"></span>${esc(text)}</span>`;
  }

  function fnTag(id) {
    const f = getFn(id);
    const m = D.statusMeta[f.status] || D.statusMeta.missing;
    return `<span class="fn-tag" data-inspect-fn="${f.id}" title="#${f.id} ${esc(f.name)}（${m.label}）"><span class="status-dot ${m.cls}"></span>#${f.id}</span>`;
  }

  function toast(msg) {
    const wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  function openDrawer({ title, sub = "", body = "", foot = "", wide = false }) {
    const bd = document.getElementById("drawerBackdrop");
    const panel = document.getElementById("drawerPanel");
    panel.classList.toggle("wide", !!wide);
    document.getElementById("drawerTitle").textContent = title;
    document.getElementById("drawerSub").textContent = sub;
    document.getElementById("drawerBody").innerHTML = body;
    document.getElementById("drawerFoot").innerHTML = foot || `<button class="btn" type="button" data-close-drawer>關閉</button>`;
    bd.classList.add("is-open");
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").classList.remove("is-open");
  }

  function openModal({ title, sub = "", body = "", foot = "", wide = false }) {
    const bd = document.getElementById("modalBackdrop");
    const card = document.getElementById("modalCard");
    card.classList.toggle("wide", !!wide);
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalSub").textContent = sub;
    document.getElementById("modalBody").innerHTML = body;
    document.getElementById("modalFoot").innerHTML = foot || `<button class="btn" type="button" data-close-modal>關閉</button>`;
    bd.classList.add("is-open");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("is-open");
  }

  function registerScreen(name, meta) {
    screens[name] = meta;
  }

  function navigate(route, sub = "") {
    if (!screens[route]) route = "dashboard";
    state.route = route;
    state.sub = sub || screens[route].defaultSub || "";
    const meta = screens[route];

    document.getElementById("topbarTitle").textContent = meta.title;
    document.getElementById("topbarSub").textContent = meta.subtitle;

    document.querySelectorAll(".rail-btn[data-nav]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === route);
    });

    const root = document.getElementById("workspaceRoot");
    root.innerHTML = meta.render(state);
    if (typeof meta.bind === "function") meta.bind(root, state);

    renderFlowBar();
  }

  function renderFlowBar() {
    const list = state.flowTrack === "onboarding" ? D.onboardingSteps : D.dailySteps;
    if (state.flowIndex < 0) state.flowIndex = 0;
    if (state.flowIndex >= list.length) state.flowIndex = list.length - 1;
    const cur = list[state.flowIndex];

    document.querySelectorAll("[data-flow-track]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.flowTrack === state.flowTrack);
    });

    const prefix = state.flowTrack === "onboarding" ? `Onboarding ${cur.step}/10` : `日常 ${cur.step}/9`;
    const catTag = cur.cat ? ` · 類 ${cur.cat}` : "";
    const info = document.getElementById("flowStepInfo");
    info.innerHTML = `
      <span class="flow-step-num">${prefix}${catTag}</span>
      <span class="flow-step-title">${esc(cur.title)}</span>
      ${statusDot(cur.status)}
      <span class="muted" style="overflow:hidden;text-overflow:ellipsis;">— ${esc(cur.system)}</span>
    `;
    document.getElementById("flowPrevBtn").disabled = state.flowIndex === 0;
    document.getElementById("flowNextBtn").disabled = state.flowIndex === list.length - 1;
  }

  function goToFlowStep(track, idx) {
    state.flowTrack = track;
    const list = track === "onboarding" ? D.onboardingSteps : D.dailySteps;
    state.flowIndex = Math.max(0, Math.min(list.length - 1, idx));
    const cur = list[state.flowIndex];
    navigate(cur.route, cur.sub || "");
  }

  function openRegistryDrawer(filterSec = "ALL", filterStatus = "ALL", search = "") {
    const secs = ["ALL", "§1", "§2", "§3", "§4", "§5", "§6", "§7", "§8", "§9", "§10", "§11", "§12", "§13"];
    const q = search.trim().toLowerCase();
    const rows = D.functions.filter((f) => {
      if (filterSec !== "ALL" && f.sec !== filterSec) return false;
      if (filterStatus !== "ALL" && f.status !== filterStatus) return false;
      if (q && !(`${f.id} ${f.name} ${f.sec}`.toLowerCase().includes(q))) return false;
      return true;
    });

    const cntLive = D.functions.filter((f) => f.status === "live").length;
    const cntPartial = D.functions.filter((f) => f.status === "partial").length;
    const cntMissing = D.functions.filter((f) => f.status === "missing").length;

    const body = `
      <div class="row-between mb-12" style="flex-wrap:wrap;">
        <div class="row-start">
          ${statusDot("live", `已 live：${cntLive}`)}
          ${statusDot("partial", `部分：${cntPartial}`)}
          ${statusDot("missing", `未有（目標形態）：${cntMissing}`)}
        </div>
        <span class="text-xs muted">共 ${D.functions.length} 項（★ 為 2026-12-28 核實修訂）</span>
      </div>
      <div class="row-start mb-12">
        <input class="input input-sm" id="regSearch" style="width:220px;" type="text" placeholder="搜尋編號 / 名稱..." value="${esc(search)}" />
        <select class="select input-sm" id="regSec">
          ${secs.map((s) => `<option value="${s}" ${s === filterSec ? "selected" : ""}>${s === "ALL" ? "全部分區 (§1–§13)" : s}</option>`).join("")}
        </select>
        <select class="select input-sm" id="regStatus">
          <option value="ALL" ${filterStatus === "ALL" ? "selected" : ""}>全部狀態</option>
          <option value="live" ${filterStatus === "live" ? "selected" : ""}>已 live</option>
          <option value="partial" ${filterStatus === "partial" ? "selected" : ""}>部分</option>
          <option value="missing" ${filterStatus === "missing" ? "selected" : ""}>未有</option>
        </select>
      </div>
      <div class="table-wrap" style="border:1px solid var(--border);border-radius:var(--radius-md);max-height:66vh;">
        <table class="data-table">
          <thead><tr><th>#</th><th>分區</th><th>功能名稱</th><th>狀態</th><th>Pri</th><th>前往頁面</th></tr></thead>
          <tbody>
            ${rows.map((f) => `
              <tr>
                <td style="font-variant-numeric:tabular-nums;"><strong>#${f.id}</strong></td>
                <td class="muted">${f.sec}</td>
                <td>${esc(f.name)}</td>
                <td>${statusDot(f.status)}</td>
                <td class="muted">${esc(f.pri)}</td>
                <td><button class="btn-link" type="button" data-jump-route="${f.route}" data-jump-sub="${esc(f.sub || "")}">打開 →</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    openDrawer({
      title: `全功能清單對照 (${rows.length} / 165 項)`,
      sub: "底本：01-full-function-list.md · 2026-12-28 核實口徑",
      body,
      wide: true
    });

    const secEl = document.getElementById("regSec");
    const stEl = document.getElementById("regStatus");
    const qEl = document.getElementById("regSearch");
    const refresh = () => openRegistryDrawer(secEl.value, stEl.value, qEl.value);
    secEl.addEventListener("change", refresh);
    stEl.addEventListener("change", refresh);
    qEl.addEventListener("keydown", (e) => { if (e.key === "Enter") refresh(); });
    document.querySelectorAll("[data-jump-route]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDrawer();
        navigate(btn.dataset.jumpRoute, btn.dataset.jumpSub);
      });
    });
  }

  function openFnQuickModal(id) {
    const f = getFn(Number(id));
    openModal({
      title: `#${f.id} ${f.sec} 功能核實卡`,
      sub: "來源：01-full-function-list.md",
      body: `
        <div class="col-gap">
          <div style="font-size:14px;font-weight:600;">${esc(f.name)}</div>
          <div class="row-start">
            ${statusDot(f.status)}
            <span class="chip">Priority: ${esc(f.pri)}</span>
            ${f.star ? `<span class="chip">★ 2026-12-28 核實修訂</span>` : ""}
          </div>
          <div class="note-callout ${f.status === "live" ? "live" : f.status === "partial" ? "warn" : "gray"}">
            ${f.status === "live"
              ? "真系統已驗證在場行到。"
              : f.status === "partial"
                ? "系統有一半，欠嗰半已喺功能名及頁面註明，唔當已全齊。"
                : "目前未起；mockup 顯示嘅係完整目標形態，唔代表已啟用或已連接。"}
          </div>
        </div>
      `,
      foot: `
        <button class="btn" type="button" data-close-modal>關閉</button>
        <button class="btn btn-primary" type="button" id="fnJumpBtn">跳到所在頁面</button>
      `
    });
    const jump = document.getElementById("fnJumpBtn");
    if (jump) jump.addEventListener("click", () => { closeModal(); navigate(f.route, f.sub || ""); });
  }

  function openFlowMatrixModal() {
    const obRows = D.onboardingSteps.map((s) => `
      <tr class="is-clickable" data-flow-pick="onboarding" data-flow-idx="${s.step - 1}">
        <td><strong>${s.step}</strong></td>
        <td>${esc(s.title)}</td>
        <td><span class="chip">${s.cat}</span></td>
        <td class="text-sm">${esc(s.system)}</td>
        <td>${statusDot(s.status)}</td>
      </tr>
    `).join("");

    const dlRows = D.dailySteps.map((s) => `
      <tr class="is-clickable" data-flow-pick="daily" data-flow-idx="${s.step - 1}">
        <td><strong>${s.step}</strong></td>
        <td><span class="chip">${esc(s.slot)}</span></td>
        <td>${esc(s.title)}</td>
        <td class="text-sm">${esc(s.system)}</td>
        <td>${statusDot(s.status)}</td>
      </tr>
    `).join("");

    openModal({
      title: "CRFX Console Onboarding Materials — 全流程正本",
      sub: "撳任何一格即刻跳去對應頁面（02-onboarding-steps.md）",
      wide: true,
      body: `
        <h4 style="font-size:13px;margin-bottom:6px;">第一部分：註冊設定 10 格（① 客自己 set / ② System 自動 / ③ 問一條問題幫佢 set）</h4>
        <div class="table-wrap mb-12" style="border:1px solid var(--border);border-radius:var(--radius-md);max-height:260px;">
          <table class="data-table">
            <thead><tr><th>#</th><th>User steps</th><th>類</th><th>System 對應（核實版）</th><th>狀態</th></tr></thead>
            <tbody>${obRows}</tbody>
          </table>
        </div>
        <h4 style="font-size:13px;margin-bottom:6px;">第二部分：商戶日常 9 格</h4>
        <div class="table-wrap" style="border:1px solid var(--border);border-radius:var(--radius-md);max-height:240px;">
          <table class="data-table">
            <thead><tr><th>#</th><th>時段</th><th>User 日常</th><th>System 對應（核實版）</th><th>狀態</th></tr></thead>
            <tbody>${dlRows}</tbody>
          </table>
        </div>
      `
    });
    document.querySelectorAll("[data-flow-pick]").forEach((tr) => {
      tr.addEventListener("click", () => {
        closeModal();
        goToFlowStep(tr.dataset.flowPick, Number(tr.dataset.flowIdx));
      });
    });
  }

  function setImpersonating(active) {
    state.impersonating = !!active;
    document.getElementById("impersonateBar").classList.toggle("is-active", state.impersonating);
    toast(state.impersonating ? "已進入 Login as 模式（#164 Audit log 已記錄）" : "已退出 Login as 模式");
  }

  function cyclePresence() {
    const order = ["online", "away", "offline"];
    const labels = { online: "CS Lead · 在線", away: "CS Lead · 離開 (暫停自動派單)", offline: "CS Lead · 離線" };
    state.presence = order[(order.indexOf(state.presence) + 1) % order.length];
    const dot = document.getElementById("railPresenceDot");
    dot.className = "avatar-presence" + (state.presence === "online" ? "" : " " + state.presence);
    document.getElementById("railPresenceText").textContent = labels[state.presence];
    toast(`在線狀態已切換：${labels[state.presence]}（#42 部分）`);
  }

  function bindGlobal() {
    // Rail toggle
    document.getElementById("railToggleBtn").addEventListener("click", () => {
      document.getElementById("appShell").classList.toggle("rail-expanded");
    });

    // Global delegated clicks
    document.body.addEventListener("click", (e) => {
      const fnEl = e.target.closest("[data-inspect-fn]");
      if (fnEl) {
        e.stopPropagation();
        openFnQuickModal(fnEl.dataset.inspectFn);
        return;
      }
      const navEl = e.target.closest("[data-nav]");
      if (navEl) {
        navigate(navEl.dataset.nav, navEl.dataset.subtab || "");
        return;
      }
      if (e.target.closest("[data-close-drawer]") || e.target.id === "drawerBackdrop") {
        closeDrawer();
      }
      if (e.target.closest("[data-close-modal]") || e.target.id === "modalBackdrop") {
        closeModal();
      }
    });

    document.getElementById("drawerCloseBtn").addEventListener("click", closeDrawer);
    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    document.getElementById("openRegistryBtn").addEventListener("click", () => openRegistryDrawer());
    document.getElementById("toggleFlowBtn").addEventListener("click", () => {
      document.getElementById("flowBar").classList.toggle("is-hidden");
    });
    document.getElementById("hideTrialBtn").addEventListener("click", () => {
      document.getElementById("trialBar").classList.add("is-hidden");
    });
    document.getElementById("exitImpersonateBtn").addEventListener("click", () => setImpersonating(false));
    document.getElementById("presenceTrigger").addEventListener("click", cyclePresence);

    document.getElementById("wsSelect").addEventListener("change", (e) => {
      toast(`已切換 Workspace：${e.target.options[e.target.selectedIndex].text}（#7 示例）`);
    });

    // Flow stepper buttons
    document.querySelectorAll("[data-flow-track]").forEach((btn) => {
      btn.addEventListener("click", () => goToFlowStep(btn.dataset.flowTrack, 0));
    });
    document.getElementById("flowPrevBtn").addEventListener("click", () => goToFlowStep(state.flowTrack, state.flowIndex - 1));
    document.getElementById("flowNextBtn").addEventListener("click", () => goToFlowStep(state.flowTrack, state.flowIndex + 1));
    document.getElementById("flowMatrixBtn").addEventListener("click", openFlowMatrixModal);

    // Floating Support Widget (#146)
    const fab = document.getElementById("supportFab");
    const pop = document.getElementById("supportPopup");
    fab.addEventListener("click", () => pop.classList.toggle("is-open"));
    document.getElementById("closeSupportBtn").addEventListener("click", () => pop.classList.remove("is-open"));

    function appendSupportMsg(side, text) {
      const st = document.getElementById("supportStream");
      const div = document.createElement("div");
      div.className = `bubble bubble-${side}`;
      div.style.maxWidth = "92%";
      div.textContent = text;
      st.appendChild(div);
      st.scrollTop = st.scrollHeight;
    }

    document.querySelectorAll("[data-support-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.supportQ === "coexist") {
          appendSupportMsg("out", "WhatsApp App 同 API 共存得唔得？");
          appendSupportMsg("in", "現時共存未通（Meta 個案 30106467712370246 / error 133010 跟進中）。建議先用全新號碼行 API。");
        } else {
          appendSupportMsg("out", "我想轉真人客服");
          appendSupportMsg("in", "已記錄轉真人請求（示範用，#146 未有真實派單）。");
        }
      });
    });
    document.getElementById("supportSendBtn").addEventListener("click", () => {
      const inp = document.getElementById("supportInput");
      if (!inp.value.trim()) return;
      appendSupportMsg("out", inp.value.trim());
      appendSupportMsg("in", "收到！呢個係支援 Widget 目標形態示例（#146）。");
      inp.value = "";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindGlobal();
    navigate("dashboard", "");
  });

  return {
    state,
    esc,
    getFn,
    statusDot,
    fnTag,
    toast,
    openDrawer,
    closeDrawer,
    openModal,
    closeModal,
    registerScreen,
    navigate,
    goToFlowStep,
    openRegistryDrawer,
    openFlowMatrixModal,
    setImpersonating
  };
})();
