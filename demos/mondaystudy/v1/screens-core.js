/* CRFX Console — Dashboard + Six Core Modules (Inbox, Contacts, Broadcasts/Templates, Flow Builder, AI Chatbot, Analytics) */
(function () {
  const C = window.CRFX;
  const D = window.CRFX_DATA;
  const { esc, statusDot, fnTag, toast, openDrawer, openModal, closeModal, navigate } = C;

  /* ================= 1. DASHBOARD ================= */
  C.registerScreen("dashboard", {
    title: "Dashboard",
    subtitle: "總覽與每日開工入口（示例數據）",
    render(st) {
      const doneCnt = Object.values(st.checklistDone).filter(Boolean).length;
      const sampleBadge = st.sampleMode ? "示例數據預覽中" : "已關閉範例模式（真實空白示範）";
      return `
        <div class="scroll-pane">
          <!-- Flush Hairline KPI Band (#111) -->
          <div class="kpi-band">
            <div class="kpi-cell">
              <div class="kpi-label"><span>訊息總量 (近 7 日)</span>${fnTag(111)}</div>
              <div class="kpi-val">${st.sampleMode ? "1,842" : "0"}</div>
              <div class="kpi-meta">${statusDot("partial", "KPI 真數已接")} · 較上週 +11%</div>
            </div>
            <div class="kpi-cell">
              <div class="kpi-label"><span>Open Conversations</span>${fnTag(111)}</div>
              <div class="kpi-val">${st.sampleMode ? "24" : "0"}</div>
              <div class="kpi-meta">含 7 單未分派 · <a data-nav="inbox">去 Inbox 處理 →</a></div>
            </div>
            <div class="kpi-cell">
              <div class="kpi-label"><span>Unreplied 未覆數</span>${fnTag(31)}</div>
              <div class="kpi-val muted">${st.sampleMode ? "—" : "—"}</div>
              <div class="kpi-meta">${statusDot("missing", "Dashboard 未有此格")} · <a data-nav="inbox">改於 Inbox 篩選睇</a></div>
            </div>
            <div class="kpi-cell">
              <div class="kpi-label"><span>Contacts 總數</span>${fnTag(45)}</div>
              <div class="kpi-val">${st.sampleMode ? "1,290" : "0"}</div>
              <div class="kpi-meta">${statusDot("live")} · 7 個 Lifecycle 階段</div>
            </div>
            <div class="kpi-cell">
              <div class="kpi-label"><span>Broadcasts 已發送</span>${fnTag(66)}</div>
              <div class="kpi-val">${st.sampleMode ? "18" : "0"}</div>
              <div class="kpi-meta">${statusDot("live")} · 近 30 日（示例）</div>
            </div>
          </div>

          <!-- Top Utility Banner for #121, #106, #144, #147 -->
          <div class="filter-toolbar">
            <div class="toolbar-group">
              <span class="chip">${sampleBadge}</span>
              <label class="row-start text-sm" style="cursor:pointer;">
                <input type="checkbox" id="dashSampleToggle" ${st.sampleMode ? "checked" : ""} />
                <span>範例儀表板開關 ${fnTag(121)}</span>
              </label>
              <button class="btn btn-sm" type="button" id="dashAskAiBtn">Ask AI 問數 ${fnTag(106)}</button>
            </div>
            <div class="toolbar-group">
              <button class="btn btn-sm" type="button" id="dashBannerBtn">引導橫額預覽 ${fnTag(144)}</button>
              <button class="btn btn-sm" type="button" id="dashUnlockBtn">解鎖彈窗 ${fnTag(147)}</button>
              <button class="btn btn-sm btn-primary" type="button" data-nav="inbox">進入團隊 Inbox</button>
            </div>
          </div>

          <div class="page-section">
            <div class="grid-2-wide">
              <div class="card card-pad">
                <div class="card-head">
                  <div>
                    <div class="card-title">Broadcast 最近表現（示例）</div>
                    <div class="card-sub">數據回收報告面係部分（#120）· 點擊查看詳細報告</div>
                  </div>
                  <div class="row-start">${fnTag(120)} <button class="btn-link" type="button" data-nav="analytics" data-subtab="broadcast">查看報告 →</button></div>
                </div>
                <div class="col-gap">
                  <div class="bar-row"><span>送達率 Delivered</span><div class="bar-track"><div class="bar-fill wa" style="width:${st.sampleMode ? 96 : 0}%;"></div></div><span>${st.sampleMode ? "96.4%" : "0%"}</span></div>
                  <div class="bar-row"><span>已讀率 Read</span><div class="bar-track"><div class="bar-fill" style="width:${st.sampleMode ? 76 : 0}%;"></div></div><span>${st.sampleMode ? "76.1%" : "0%"}</span></div>
                  <div class="bar-row"><span>回覆／掣互動率</span><div class="bar-track"><div class="bar-fill" style="width:${st.sampleMode ? 19 : 0}%;"></div></div><span>${st.sampleMode ? "19.3%" : "0%"}</span></div>
                  <div class="bar-row"><span>退訂 STOP</span><div class="bar-track"><div class="bar-fill gray" style="width:${st.sampleMode ? 2 : 0}%;"></div></div><span>${st.sampleMode ? "0.7%" : "0%"}</span></div>
                </div>
                <div class="note-callout warn mt-12">
                  核實備註：Workspace 週報 email digest ${fnTag(165)} 暫未有，商戶每日／每週現需自行登入睇數。
                </div>
              </div>

              <div class="card card-pad">
                <div class="card-head">
                  <div>
                    <div class="card-title">Onboarding 設定進度</div>
                    <div class="card-sub">註冊設定 10 格完成 ${doneCnt} / 10 ${fnTag(6)}</div>
                  </div>
                  <button class="btn-link" type="button" data-nav="onboarding" data-subtab="checklist">完整清單 →</button>
                </div>
                <div class="progress-track mb-12"><div class="progress-fill" style="width:${doneCnt * 10}%;"></div></div>
                <div class="col-gap" style="gap:6px;">
                  <div class="field-row"><span>${statusDot("partial", "Admin 開戶 + Invite")}</span><a data-nav="auth" data-subtab="invite">去第 1 格</a></div>
                  <div class="field-row"><span>${statusDot("partial", "連 WhatsApp 新號（SOP 陪行）")}</span><a data-nav="channels" data-subtab="pre">去第 3 格</a></div>
                  <div class="field-row"><span>${statusDot("live", "請同事入嚟（#105 已通）")}</span><a data-nav="settings" data-subtab="users">去第 6 格</a></div>
                  <div class="field-row"><span>${statusDot("partial", "上載 KB 文件（網址未有）")}</span><a data-nav="ai" data-subtab="kb">去第 7 格</a></div>
                  <div class="field-row" style="border-bottom:0;"><span>${statusDot("partial", "第一次群發（WABA 需送審）")}</span><a data-nav="broadcasts" data-subtab="first">去第 9 格</a></div>
                </div>
              </div>
            </div>
          </div>

          <div class="page-section">
            <div class="grid-3">
              <div class="card card-pad">
                <div class="card-head">
                  <div class="card-title">AI 用量與點數 ${fnTag(107)}</div>
                  ${statusDot("partial")}
                </div>
                <div style="font-family:var(--font-display);font-size:22px;font-weight:700;">14,820 <span class="text-xs muted" style="font-weight:400;">/ 20,000 Credits (示例)</span></div>
                <div class="text-xs muted mt-8">真 LLM 未接通（#86），KB 檢索 r3 部署中。點數帳本設計已有，尚未接上 AI 前台。</div>
                <div class="mt-8"><a data-nav="ai" data-subtab="credits">查看逐項成本與 BYOK →</a></div>
              </div>

              <div class="card card-pad">
                <div class="card-head">
                  <div class="card-title">每日運作快捷入口</div>
                  <span class="text-xs muted">日常 9 格</span>
                </div>
                <div class="col-gap" style="gap:6px;">
                  <div class="field-row"><span>1. Inbox 人手覆客 / 派單</span><a data-nav="inbox">開啟</a></div>
                  <div class="field-row"><span>2. Lifecycle 7 階段跟進</span><a data-nav="contacts" data-subtab="lifecycle">睇板</a></div>
                  <div class="field-row"><span>3. 追擊 Engine（已實證）</span><a data-nav="flows" data-subtab="canvas">檢視</a></div>
                  <div class="field-row" style="border-bottom:0;"><span>4. 每週報表（#112 未有）</span><a data-nav="analytics" data-subtab="overview">開啟</a></div>
                </div>
              </div>

              <div class="card card-pad">
                <div class="card-head">
                  <div class="card-title">渠道連接狀態摘要 ${fnTag(24)}</div>
                  <a data-nav="channels">管理</a>
                </div>
                <div class="col-gap" style="gap:6px;">
                  <div class="field-row"><span>WhatsApp 全新號碼 ${fnTag(12)}</span>${statusDot("live", "已連接")}</div>
                  <div class="field-row"><span>WhatsApp 共存 ${fnTag(13)}</span>${statusDot("partial", "Meta 跟進中")}</div>
                  <div class="field-row"><span>Instagram DM ${fnTag(15)}</span>${statusDot("missing", "未連接 / Coming soon")}</div>
                  <div class="field-row" style="border-bottom:0;"><span>FB Messenger ${fnTag(16)}</span>${statusDot("missing", "未連接 / Coming soon")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },
    bind(root, st) {
      root.querySelector("#dashSampleToggle").addEventListener("change", (e) => {
        st.sampleMode = e.target.checked;
        navigate("dashboard");
      });
      root.querySelector("#dashAskAiBtn").addEventListener("click", () => openAskAiModal());
      root.querySelector("#dashBannerBtn").addEventListener("click", () => {
        openModal({
          title: "引導橫額／教學 Modal (#144 目標形態)",
          sub: "狀態：未有",
          body: `<div class="note-callout">歡迎使用 CRFX Console！建議完成以下 3 步先開波：<br/>1. 確認 WhatsApp 連接狀態（全新號碼已 live）<br/>2. 匯入第一批聯絡人或用測試聯絡人<br/>3. 上載 FAQ PDF 入 Knowledge Base</div>`,
          foot: `<button class="btn" type="button" data-close-modal>稍後</button><button class="btn btn-primary" type="button" id="goObFromModal">前往 Onboarding</button>`
        });
        document.getElementById("goObFromModal").addEventListener("click", () => { closeModal(); navigate("onboarding"); });
      });
      root.querySelector("#dashUnlockBtn").addEventListener("click", () => {
        openModal({
          title: "🎉 遊戲化解鎖彈窗 (#147 目標形態)",
          sub: "狀態：未有",
          body: `<div class="col-gap"><p style="margin:0;">示範：你已完成「請第一個同事入嚟」里程碑，解鎖 <strong>團隊協作指南</strong>！</p><div class="progress-track"><div class="progress-fill" style="width:40%;"></div></div><span class="text-xs muted">已完成 4 / 10 個 onboarding 項目</span></div>`
        });
      });
    }
  });

  function openAskAiModal() {
    openModal({
      title: "Ask AI 問數 (#106 目標形態)",
      sub: "狀態：未有 · 自然語言查詢儀表板",
      body: `
        <div class="col-gap">
          <div class="note-callout gray">示範查詢（扣點提示 #108：每次查詢預計扣除 2 Credits，現未接通真 LLM）。</div>
          <input class="input" id="askAiInput" type="text" value="上週 WhatsApp 邊段時間最多未分派對話？" />
          <div class="card card-pad" style="background:var(--surface-subtle);">
            <div class="text-xs muted mb-8">AI 示例回答</div>
            <div class="text-sm">根據示例數據，上週 <strong>週五 19:00–21:00</strong> 及 <strong>週日 14:00–16:00</strong> 未分派對話最多（各 14 宗），建議調整辦公時間自動分流 (#76)。</div>
          </div>
        </div>
      `
    });
  }

  /* ================= 2. INBOX (4-PANE FULL-BLEED) ================= */
  C.registerScreen("inbox", {
    title: "Inbox",
    subtitle: "團隊收件匣 · 4 欄貼邊版面（覆客以人手為主，真 LLM 未接通）",
    render(st) {
      let list = D.conversations.slice();
      if (st.inboxView === "mine") list = list.filter((c) => c.mine);
      if (st.inboxView === "unassigned") list = list.filter((c) => !c.assigned);
      if (st.inboxView === "collab") list = list.filter((c) => c.collab);
      if (st.inboxUnreplied) list = list.filter((c) => c.unreplied);
      if (st.inboxSort === "oldest") list.reverse();

      const active = D.conversations.find((c) => c.id === st.inboxConvId) || list[0] || D.conversations[0];
      const msgHtml = active.messages.map((m) => {
        if (m.type === "sys") return `<div class="sys-event">${esc(m.text)} ${fnTag(43)}</div>`;
        if (m.type === "note") return `<div class="bubble bubble-note"><strong>內部交接備註 (#37)</strong> · ${esc(m.time)}<br/>${esc(m.text)}</div>`;
        return `<div class="bubble bubble-${m.type}">${esc(m.text)}<span class="bubble-time">${esc(m.time)}</span></div>`;
      }).join("");

      return `
        <div class="pane-layout">
          <!-- Pane 1: View / Custom Inbox / Lifecycle tree (#27, #28, #29) -->
          <div class="pane inbox-views pane-subtle">
            <div class="pane-head">
              <strong style="font-size:12.5px;">收件匣視圖</strong>
              ${fnTag(27)}
            </div>
            <div class="pane-body">
              <div class="tree-group-title">標準視圖</div>
              <button class="tree-item ${st.inboxView === "all" ? "is-active" : ""}" data-inbox-view="all"><span>All 全部</span><span class="tree-count">${D.conversations.length}</span></button>
              <button class="tree-item ${st.inboxView === "mine" ? "is-active" : ""}" data-inbox-view="mine"><span>Mine 我負責</span><span class="tree-count">1</span></button>
              <button class="tree-item ${st.inboxView === "unassigned" ? "is-active" : ""}" data-inbox-view="unassigned"><span>Unassigned 未分派</span><span class="tree-count">1</span></button>
              <button class="tree-item ${st.inboxView === "collab" ? "is-active" : ""}" data-inbox-view="collab"><span>Collaborations 協作</span><span class="tree-count">1</span></button>

              <div class="tree-group-title">Custom Inbox ${fnTag(28)}</div>
              <button class="tree-item" type="button" id="newCustomInboxBtn"><span>＋ 建立自訂視圖</span></button>
              <button class="tree-item" type="button" data-toast-msg="Custom Inbox（私人/公開/共享）為 #28 目標形態"><span>晚市訂座 (共享示例)</span><span class="tree-count">2</span></button>

              <div class="tree-group-title">Lifecycle 分段 ${fnTag(29)}</div>
              ${D.lifecycleStages.slice(0, 5).map((s) => `<button class="tree-item" type="button" data-toast-msg="按 ${esc(s.name)} 篩選 (#29 目標形態)"><span>${esc(s.name.split(" ")[0])}</span><span class="tree-count">${s.count}</span></button>`).join("")}

              <div class="tree-group-title">教學與狀態</div>
              <button class="tree-item" type="button" id="inboxEmptyPreviewBtn"><span>空狀態教學預覽 ${fnTag(143)}</span></button>
            </div>
          </div>

          <!-- Pane 2: Conversation List (#26, #30, #31, #32, #44) -->
          <div class="pane inbox-list">
            <div class="pane-head" style="flex-direction:column;align-items:stretch;gap:8px;">
              <div class="row-between">
                <input class="input input-sm w-full" id="inboxSearch" type="text" placeholder="搜尋名稱（標籤搜尋見進階篩選）" />
                <button class="btn btn-sm" type="button" id="inboxFilterDrawerBtn" title="進階篩選 drawer (#32)">篩選</button>
              </div>
              <div class="row-between">
                <label class="row-start text-xs" style="cursor:pointer;">
                  <input type="checkbox" id="unrepliedToggle" ${st.inboxUnreplied ? "checked" : ""} />
                  <span>Unreplied ${fnTag(31)}</span>
                </label>
                <select class="select input-sm" id="inboxSortSel" title="排序 (#30)">
                  <option value="newest" ${st.inboxSort === "newest" ? "selected" : ""}>Newest</option>
                  <option value="oldest" ${st.inboxSort === "oldest" ? "selected" : ""}>Oldest</option>
                  <option value="longest">Longest Open</option>
                  <option value="shortest">Shortest Open</option>
                </select>
              </div>
            </div>
            <div class="pane-body">
              ${list.map((c) => `
                <div class="conv-item ${c.id === active.id ? "is-selected" : ""}" data-conv-id="${c.id}">
                  <div class="conv-row">
                    <span class="conv-name">${esc(c.name)}</span>
                    <span class="conv-time">${esc(c.time)}</span>
                  </div>
                  <div class="conv-preview">${esc(c.preview)}</div>
                  <div class="conv-meta">
                    <span>${statusDot("live", c.channel)}</span>
                    <span>負責人：<strong>${esc(c.owner)}</strong> ${fnTag(44)}</span>
                  </div>
                </div>
              `).join("") || `<div class="pane-pad text-sm muted">呢個篩選條件下暫無對話。</div>`}
            </div>
          </div>

          <!-- Pane 3: Reading / Chat Area -->
          <div class="pane inbox-chat">
            <div class="pane-head">
              <div>
                <div class="row-start">
                  <strong style="font-size:13.5px;">${esc(active.name)}</strong>
                  ${statusDot("live", active.channel)}
                  <span class="chip">${esc(active.stage)}</span>
                </div>
                <div class="text-xs muted">人手覆為主 · AI 自動覆客真 LLM 未接通 (#86) · 最後互動 ${esc(active.lastActive)}</div>
              </div>
              <div class="row-start">
                <select class="select input-sm" id="inboxAssignSel" title="人手指派 (#33)">
                  <option value="Chan Mei" ${active.owner === "Chan Mei" ? "selected" : ""}>指派: Chan Mei</option>
                  <option value="Ho Kit" ${active.owner === "Ho Kit" ? "selected" : ""}>指派: Ho Kit</option>
                  <option value="Wong Siu" ${active.owner === "Wong Siu" ? "selected" : ""}>指派: Wong Siu</option>
                  <option value="未分派" ${active.owner === "未分派" ? "selected" : ""}>未分派</option>
                </select>
                <button class="btn btn-sm" type="button" id="snoozeBtn" title="Snooze 擱置 (#36)">Snooze</button>
                <button class="btn btn-sm" type="button" id="callBtn" title="WhatsApp 通話 (#155)">通話</button>
                <button class="btn btn-sm" type="button" id="summaryBtn" title="對話/交接摘要 (#101)">摘要</button>
                <button class="btn btn-sm btn-primary" type="button" id="resolveBtn" title="Resolve + Closing notes + AI 情緒 (#38,#39)">關閉/結案</button>
                <button class="btn btn-sm" type="button" id="toggleDetailBtn">${st.inboxDetailOpen ? "摺疊詳情" : "展開詳情"}</button>
              </div>
            </div>

            <div class="chat-stream" id="chatStream">${msgHtml}</div>

            <!-- Composer (#40, #41, #99, #100, #102, #128) -->
            <div class="composer-box">
              <div class="snippet-popover" id="snippetPopover">
                <div class="pane-head" style="padding:7px 10px;">
                  <strong class="text-xs">Snippets 罐頭回覆（種子 4 條已入）</strong>${fnTag(41)}
                </div>
                ${D.savedReplies4.map((r, i) => `
                  <div class="conv-item" style="padding:7px 10px;" data-snippet-idx="${i}">
                    <div class="row-between"><strong class="text-xs">${esc(r.slash)}</strong><span class="chip">${esc(r.topic)}</span></div>
                    <div class="text-xs muted">${esc(r.text)}</div>
                  </div>
                `).join("")}
              </div>

              <div class="composer-tools">
                <div class="row-start">
                  <button class="btn btn-sm ${!st.inboxNoteMode ? "btn-primary" : ""}" type="button" id="modeReplyBtn">回覆客</button>
                  <button class="btn btn-sm ${st.inboxNoteMode ? "btn-primary" : ""}" type="button" id="modeNoteBtn">內部備註 (#37)</button>
                  <button class="btn btn-sm" type="button" id="snippetBtn">/ Snippets</button>
                  <button class="btn btn-sm" type="button" data-toast-msg="Emoji 掣 (#40 欠此項，目標形態)">😊</button>
                  <button class="btn btn-sm" type="button" data-toast-msg="附件／Files 檔案庫 (#40, #140)">附件</button>
                  <button class="btn btn-sm" type="button" data-nav="broadcasts" data-subtab="templates">範本</button>
                  <button class="btn btn-sm" type="button" data-toast-msg="語音訊息掣 (#40 欠此項，目標形態)">語音</button>
                </div>
                <div class="row-start">
                  <button class="btn btn-sm" type="button" id="aiAssistBtn">AI 草擬 ${fnTag(99)}</button>
                  <button class="btn btn-sm" type="button" id="aiPromptsBtn">AI Prompts ${fnTag(100)}</button>
                  <button class="btn btn-sm" type="button" id="aiTranslateBtn">翻譯 ${fnTag(102)}</button>
                  <button class="btn btn-sm" type="button" id="productCardBtn">產品卡/付款 ${fnTag(128)}</button>
                </div>
              </div>
              <div class="row-between" style="gap:8px;">
                <input class="input w-full" id="composerInput" type="text" placeholder="${st.inboxNoteMode ? "輸入內部交接備註（客睇唔到）..." : "輸入回覆或打 / 叫出 Snippets（示範用）..."}" />
                <button class="btn btn-primary" type="button" id="composerSendBtn">${st.inboxNoteMode ? "新增備註" : "發送"}</button>
              </div>
            </div>
          </div>

          <!-- Pane 4: Collapsible Detail Panel (#35, #53, #103, #48) -->
          <div class="pane inbox-detail ${st.inboxDetailOpen ? "" : "is-collapsed"}">
            <div class="pane-head">
              <strong style="font-size:12.5px;">聯絡人詳情</strong>
              <button class="btn-link" type="button" data-nav="contacts">完整檔案 →</button>
            </div>
            <div class="pane-body pane-pad">
              <div class="row-between mb-8">
                <strong style="font-size:14px;">${esc(active.name.split(" ")[0])}</strong>
                ${statusDot("live", active.channel)}
              </div>
              <div class="field-row"><span class="field-label">電話</span><span>${esc(active.phone)}</span></div>
              <div class="field-row"><span class="field-label">地區</span><span>${esc(active.area)}</span></div>
              <div class="field-row"><span class="field-label">負責人</span><span>${esc(active.owner)}</span></div>
              <div class="field-row"><span class="field-label">Lifecycle 階段</span><span>${esc(active.stage)}</span></div>
              <div class="field-row"><span class="field-label">關閉情緒 (預測)</span><span>${esc(active.sentiment)} ${fnTag(39)}</span></div>

              <div class="mt-12">
                <div class="row-between mb-8"><span class="text-xs muted">Tags（種子 7 個已入）</span>${fnTag(48)}</div>
                <div class="row-start">${active.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
              </div>

              <div class="mt-16">
                <div class="row-between mb-8"><span class="text-xs muted">指派審計 Log</span>${fnTag(35)}</div>
                ${active.audit.map((a) => `
                  <div class="text-xs" style="padding:6px 0;border-bottom:1px dashed var(--border);">
                    <div><strong>${esc(a.act)}</strong> · <span class="muted">${esc(a.t)}</span></div>
                    <div class="muted">${esc(a.from)} → ${esc(a.to)}</div>
                  </div>
                `).join("")}
              </div>

              <div class="mt-16">
                <div class="row-between mb-8"><span class="text-xs muted">CX / CSAT 評分 (1–5)</span>${fnTag(103)}</div>
                <div class="note-callout gray text-xs">
                  未有（N3 未起）— 目標形態：關閉後自動發送 1–5 問卷並寫返 CRM 分眾。
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },
    bind(root, st) {
      root.querySelectorAll("[data-inbox-view]").forEach((btn) => {
        btn.addEventListener("click", () => { st.inboxView = btn.dataset.inboxView; navigate("inbox"); });
      });
      root.querySelectorAll("[data-conv-id]").forEach((el) => {
        el.addEventListener("click", () => { st.inboxConvId = el.dataset.convId; navigate("inbox"); });
      });
      root.querySelectorAll("[data-toast-msg]").forEach((el) => {
        el.addEventListener("click", () => toast(el.dataset.toastMsg));
      });
      root.querySelector("#unrepliedToggle").addEventListener("change", (e) => { st.inboxUnreplied = e.target.checked; navigate("inbox"); });
      root.querySelector("#inboxSortSel").addEventListener("change", (e) => { st.inboxSort = e.target.value; navigate("inbox"); });
      root.querySelector("#toggleDetailBtn").addEventListener("click", () => { st.inboxDetailOpen = !st.inboxDetailOpen; navigate("inbox"); });
      root.querySelector("#modeReplyBtn").addEventListener("click", () => { st.inboxNoteMode = false; navigate("inbox"); });
      root.querySelector("#modeNoteBtn").addEventListener("click", () => { st.inboxNoteMode = true; navigate("inbox"); });

      root.querySelector("#inboxAssignSel").addEventListener("change", (e) => {
        const c = D.conversations.find((x) => x.id === st.inboxConvId);
        if (c) {
          c.audit.unshift({ t: "剛剛", act: "人手指派 (#33)", from: c.owner, to: e.target.value });
          c.owner = e.target.value;
          c.assigned = e.target.value !== "未分派";
          toast(`已指派俾 ${e.target.value}（#33 已 live）`);
          navigate("inbox");
        }
      });

      const pop = root.querySelector("#snippetPopover");
      const inp = root.querySelector("#composerInput");
      root.querySelector("#snippetBtn").addEventListener("click", () => pop.classList.toggle("is-open"));
      inp.addEventListener("input", () => {
        if (inp.value === "/") pop.classList.add("is-open");
        else if (!inp.value.startsWith("/")) pop.classList.remove("is-open");
      });
      root.querySelectorAll("[data-snippet-idx]").forEach((item) => {
        item.addEventListener("click", () => {
          inp.value = D.savedReplies4[Number(item.dataset.snippetIdx)].text;
          pop.classList.remove("is-open");
          inp.focus();
        });
      });

      root.querySelector("#composerSendBtn").addEventListener("click", () => {
        const val = inp.value.trim();
        if (!val) return;
        const c = D.conversations.find((x) => x.id === st.inboxConvId);
        if (c) {
          c.messages.push({ type: st.inboxNoteMode ? "note" : "out", text: val, time: "剛剛" });
          if (!st.inboxNoteMode) { c.preview = val; c.unreplied = false; }
          toast(st.inboxNoteMode ? "已新增內部備註 (#37 已 live)" : "已加入示範回覆（不會實際送出）");
          navigate("inbox");
        }
      });

      root.querySelector("#inboxFilterDrawerBtn").addEventListener("click", () => {
        openDrawer({
          title: "進階篩選 Drawer (#32 部分)",
          sub: "現有名稱搜尋；標籤/欄位/情緒/時間篩選為目標形態",
          body: `
            <div class="kv-form"><label>負責人</label><select class="select"><option>全部</option><option>Chan Mei</option><option>Ho Kit</option><option>未分派</option></select></div>
            <div class="kv-form"><label>標籤（現欠標籤搜尋）</label><div class="row-start">${D.labels7.map((l) => `<label class="chip"><input type="checkbox" /> ${esc(l)}</label>`).join("")}</div></div>
            <div class="kv-form"><label>渠道</label><select class="select"><option>WhatsApp（已連接）</option><option disabled>Instagram（未連接）</option><option disabled>Messenger（未連接）</option></select></div>
            <div class="kv-form"><label>AI 情緒（#39 未有）</label><select class="select"><option>全部</option><option>正向</option><option>中性</option><option>負向</option></select></div>
            <div class="kv-form"><label>時間範圍</label><input class="input" type="date" /></div>
          `,
          foot: `<button class="btn" type="button" data-close-drawer>重設</button><button class="btn btn-primary" type="button" data-close-drawer>套用篩選（示例）</button>`
        });
      });

      root.querySelector("#snoozeBtn").addEventListener("click", () => toast("已擱置對話 2 小時（#36 Snooze 已 live）"));
      root.querySelector("#callBtn").addEventListener("click", () => openModal({
        title: "WhatsApp 通話 (#155 目標形態)",
        sub: "狀態：未有",
        body: `<div class="note-callout gray">目標形態：支援打入/打出 WhatsApp 通話、通話錄音、下載及語音 AI 轉錄摘要 (#105)。<div class="mt-8"><a data-nav="calls_ads" data-close-modal>前往通話與價錢計算器 →</a></div></div>`
      }));
      root.querySelector("#summaryBtn").addEventListener("click", () => openModal({
        title: "對話摘要／交接摘要 (#101 目標形態)",
        sub: "狀態：未有 · 扣點提示 #108：1 Credit",
        body: `<div class="card card-pad" style="background:var(--surface-subtle);"><strong>客情摘要（示例）：</strong>林生查詢今晚 19:30 旺角店 6 人卡位，已口頭確認保留 15 分鐘；備註偏好靠窗位置，未落訂金。</div>`
      }));
      root.querySelector("#resolveBtn").addEventListener("click", () => openModal({
        title: "關閉對話 — Closing Notes (#38) & AI 情緒 (#39)",
        sub: "Resolve 為已 live；Closing notes 為部分；AI 情緒標籤為未有",
        body: `
          <div class="kv-form"><label>結案分類</label><select class="select"><option>已確認訂座</option><option>已報價跟進</option><option>一般查詢完成</option></select></div>
          <div class="kv-form"><label>Closing Notes</label><textarea class="textarea" rows="3" placeholder="記錄結案重點..."></textarea></div>
          <div class="note-callout gray">AI 情緒分析預覽 (#39 未有)：<strong>正向</strong> — 客戶已明確感謝並確認準時到達。</div>
        `,
        foot: `<button class="btn" type="button" data-close-modal>取消</button><button class="btn btn-primary" type="button" data-close-modal>確認關閉（示例）</button>`
      }));
      root.querySelector("#aiAssistBtn").addEventListener("click", () => {
        inp.value = "收到林生！已為你備註靠窗 6 人卡位，今晚 7:30 見。";
        toast("已填入 AI 草擬回覆（#99 未有，示範扣 1 Credit）");
      });
      root.querySelector("#aiPromptsBtn").addEventListener("click", () => openModal({
        title: "AI Prompts 改寫 (#100 目標形態)",
        sub: "Tone / Translate / Spelling / Simplify + 自訂",
        body: `<div class="row-start"><button class="btn btn-sm">更親切語氣</button><button class="btn btn-sm">精簡文字</button><button class="btn btn-sm">修正錯字</button><button class="btn btn-sm">轉正式書面語</button></div>`
      }));
      root.querySelector("#aiTranslateBtn").addEventListener("click", () => toast("AI 翻譯目標形態 (#102 未有)：粵語 ↔ 英文 / 普通話"));
      root.querySelector("#productCardBtn").addEventListener("click", () => openModal({
        title: "對話內發送產品卡／付款連結 (#128 目標形態)",
        sub: "狀態：未有 · 依賴 §10 Catalog / 電商整合",
        body: `<div class="field-row"><span>手沖壺 600ml（HK$368）</span><button class="btn btn-sm btn-primary" type="button" data-close-modal>插入產品卡</button></div><div class="field-row" style="border-bottom:0;"><span>港式精品茶葉禮盒（HK$228）</span><button class="btn btn-sm btn-primary" type="button" data-close-modal>插入產品卡</button></div>`
      }));
      root.querySelector("#newCustomInboxBtn").addEventListener("click", () => toast("建立 Custom Inbox 視圖（#28 未有，目標形態）"));
      root.querySelector("#inboxEmptyPreviewBtn").addEventListener("click", () => openModal({
        title: "Inbox 空狀態教學 (#143 目標形態)",
        sub: "新商戶未有對話時顯示",
        body: `<div class="col-gap" style="text-align:center;padding:12px;"><strong>仲未有客人訊息</strong><div class="text-sm muted">試用共用號碼發一條「Hi」或者先設定歡迎回覆，即可體驗成個收發循環。</div><div class="row-start" style="justify-content:center;"><button class="btn btn-primary" type="button" data-nav="channels" data-subtab="pre" data-close-modal>去連 WhatsApp 號</button></div></div>`
      }));
    }
  });

  /* ================= 3. CONTACTS (FULL-WIDTH TABLE + DRAWER) ================= */
  C.registerScreen("contacts", {
    title: "Contacts",
    subtitle: "聯絡人與 CRM（種子：Lifecycle 7 / Labels 7 / 屬性 21 已入數據層）",
    defaultSub: "list",
    render(st) {
      const sub = st.sub || "list";
      const tabs = [
        ["list", "聯絡人列表", 45],
        ["lifecycle", "Lifecycle 7 階段", 53],
        ["segments", "Segments 分眾", 49],
        ["fields", "自訂欄位", 46],
        ["attrs", "屬性 (21 種子)", 47],
        ["tags", "標籤 (7 種子)", 48],
        ["crm", "CRM 登記庫", 55]
      ];
      let content = "";

      if (sub === "list") {
        content = `
          <div class="filter-toolbar">
            <div class="toolbar-group">
              <input class="input input-sm" style="width:240px;" type="text" placeholder="搜尋姓名、電話、電郵..." />
              <select class="select input-sm"><option>全部 Lifecycle</option>${D.lifecycleStages.map((s) => `<option>${esc(s.name)}</option>`).join("")}</select>
            </div>
            <div class="toolbar-group">
              <button class="btn btn-sm" type="button" id="csvImportBtn">匯入 CSV ${fnTag(50)}</button>
              <button class="btn btn-sm" type="button" id="csvExportBtn">匯出 ${fnTag(51)}</button>
              <button class="btn btn-sm" type="button" id="mergeBtn">合併 Merge ${fnTag(52)}</button>
              <button class="btn btn-sm btn-primary" type="button" id="addContactBtn">＋ 新增聯絡人</button>
            </div>
          </div>
          <div class="table-wrap" style="flex:1;">
            <table class="data-table">
              <thead><tr><th>姓名</th><th>電話</th><th>電郵</th><th>地區</th><th>Lifecycle 階段</th><th>標籤</th><th>負責人</th><th>Opt-in</th><th>CSAT</th></tr></thead>
              <tbody>
                ${D.contacts.map((ct) => `
                  <tr class="is-clickable" data-contact-id="${ct.id}">
                    <td><strong>${esc(ct.name)}</strong></td>
                    <td>${esc(ct.phone)}</td>
                    <td class="muted">${esc(ct.email)}</td>
                    <td>${esc(ct.area)}</td>
                    <td>${esc(ct.stage)}</td>
                    <td>${ct.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join(" ")}</td>
                    <td>${esc(ct.owner)}</td>
                    <td>${ct.optIn === "是" ? statusDot("live", "是") : statusDot("missing", ct.optIn)}</td>
                    <td>${esc(ct.csat)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (sub === "lifecycle") {
        content = `
          <div class="filter-toolbar">
            <div class="toolbar-group">
              ${statusDot("partial", "★ 種子 7 階段已入 live；設定管理 UI 未齊 (#53)")}
              <span class="text-xs muted">冇訂單事件源，成交階段暫靠人手拖/揀，無自動觸發。</span>
            </div>
            <button class="btn btn-sm btn-primary" type="button" id="addStageBtn">＋ 自訂新階段 / Lost 階段</button>
          </div>
          <div class="kanban-row">
            ${D.lifecycleStages.map((s) => `
              <div class="kanban-col">
                <div class="kanban-head"><span>${esc(s.name)}</span><span class="muted">${s.count}</span></div>
                <div class="kanban-body">
                  ${D.contacts.filter((c) => c.stage === s.name).map((c) => `
                    <div class="kanban-card" data-contact-id="${c.id}">
                      <strong>${esc(c.name)}</strong>
                      <div class="text-xs muted">${esc(c.phone)} · ${esc(c.owner)}</div>
                      <div class="text-xs muted">來源：${esc(c.source)}</div>
                    </div>
                  `).join("") || `<div class="text-xs muted">（示例空列，支援人手拖入）</div>`}
                </div>
              </div>
            `).join("")}
          </div>
        `;
      } else if (sub === "segments") {
        content = `
          <div class="page-section scroll-pane">
            <div class="note-callout warn mb-12">Segments 分眾 (#49 部分)：現行 chips 式篩選；條件自建與進階 AND/OR 規則深化中。</div>
            <div class="grid-3">
              ${[["晚市熟客 (可廣播)", "Opt-in = 是 AND Tag = 晚市熟客", "420 人"], ["互動未回覆 (追擊池)", "Broadcast 點擊 AND Idle > 2h", "68 人"], ["已退訂 STOP 名單", "unsubscribed_stop = true", "19 人"]].map((g) => `
                <div class="card card-pad"><div class="card-title">${g[0]}</div><div class="text-xs muted mt-8">${g[1]}</div><div class="mt-12 row-between"><strong>${g[2]} (示例)</strong><button class="btn-link" type="button" data-nav="broadcasts" data-subtab="composer">用呢組群發 →</button></div></div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (sub === "fields") {
        content = `
          <div class="page-section scroll-pane">
            <div class="row-between mb-12"><div class="text-sm muted">自訂欄位管理 (#46 部分)：Name / Field ID / 類型 / 可見性</div><button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('新增自訂欄位（示例）')">＋ 新增欄位</button></div>
            <div class="card"><table class="data-table"><thead><tr><th>Name</th><th>Field ID</th><th>類型</th><th>可見性</th></tr></thead><tbody>
              <tr><td>分店偏好</td><td><code>branch_pref</code></td><td>Dropdown</td><td>全部同事</td></tr>
              <tr><td>VIP 等級</td><td><code>vip_tier</code></td><td>Text</td><td>Admin / Lead</td></tr>
              <tr><td>公司統編</td><td><code>company_br</code></td><td>Text</td><td>全部同事</td></tr>
            </tbody></table></div>
          </div>
        `;
      } else if (sub === "attrs") {
        content = `
          <div class="page-section scroll-pane">
            <div class="note-callout live mb-12">聯絡人預設屬性 21 項已入數據層（#47 部分，管理面持續完善）。可供規則及 Broadcast 分眾引用：</div>
            <div class="row-start">${D.defaultAttrs21.map((a) => `<span class="chip"><code>${a}</code></span>`).join("")}</div>
          </div>
        `;
      } else if (sub === "tags") {
        content = `
          <div class="page-section scroll-pane">
            <div class="row-between mb-12">${statusDot("live", "標籤管理 #48 已 live（種子 Labels 7 個已入庫）")}<button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('新增標籤（示例）')">＋ 新增標籤</button></div>
            <div class="card"><table class="data-table"><thead><tr><th>標籤名稱</th><th>聯絡人數 (示例)</th><th>備註</th></tr></thead><tbody>
              ${D.labels7.map((l, i) => `<tr><td><span class="chip">${esc(l)}</span></td><td>${12 + i * 9}</td><td class="muted">系統種子</td></tr>`).join("")}
            </tbody></table></div>
          </div>
        `;
      } else {
        content = `
          <div class="page-section scroll-pane">
            <div class="note-callout gray mb-12">CRM 登記庫 (#55 未有，目標形態)：集中管理公開站登記人 + Onboarding Survey Profile (#3) + Email 跟進序列。</div>
            <div class="card"><table class="data-table"><thead><tr><th>登記人</th><th>行業</th><th>團隊規模</th><th>來源</th><th>Email 跟進</th></tr></thead><tbody>
              <tr><td>Demo 茶餐廳 (示例)</td><td>餐飲</td><td>11–30 人</td><td>朋友轉介</td><td>${statusDot("missing", "未啟用")}</td></tr>
              <tr><td>Demo 手作網店 (示例)</td><td>零售電商</td><td>1–10 人</td><td>Instagram 廣告</td><td>${statusDot("missing", "未啟用")}</td></tr>
            </tbody></table></div>
          </div>
        `;
      }

      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">
            ${tabs.map(([k, lbl, id]) => `<button class="subtab ${sub === k ? "is-active" : ""}" data-sub="${k}">${lbl} ${fnTag(id)}</button>`).join("")}
          </div>
          ${content}
        </div>
      `;
    },
    bind(root) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("contacts", b.dataset.sub)));
      root.querySelectorAll("[data-contact-id]").forEach((el) => {
        el.addEventListener("click", () => {
          const ct = D.contacts.find((c) => c.id === el.dataset.contactId);
          if (!ct) return;
          openDrawer({
            title: ct.name,
            sub: `${ct.phone} · ${ct.email}`,
            body: `
              <div class="field-row"><span class="field-label">地區</span><span>${esc(ct.area)}</span></div>
              <div class="field-row"><span class="field-label">Lifecycle 階段</span><span>${esc(ct.stage)}</span></div>
              <div class="field-row"><span class="field-label">負責人</span><span>${esc(ct.owner)}</span></div>
              <div class="field-row"><span class="field-label">Opt-in 推廣</span><span>${esc(ct.optIn)}</span></div>
              <div class="field-row"><span class="field-label">來源</span><span>${esc(ct.source)}</span></div>
              <div class="mt-12"><div class="text-xs muted mb-8">標籤</div><div class="row-start">${ct.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>
              <div class="mt-16 note-callout gray">封鎖聯絡人 Block Contact ${fnTag(54)} 為目標形態（未有）。</div>
            `,
            foot: `<button class="btn" type="button" id="blockBtn">封鎖聯絡人 (#54)</button><button class="btn btn-primary" type="button" data-close-drawer data-nav="inbox">去 Inbox 對話</button>`
          });
          document.getElementById("blockBtn").addEventListener("click", () => toast("Block Contact (#54 未有，目標形態)"));
        });
      });
      const imp = root.querySelector("#csvImportBtn");
      if (imp) imp.addEventListener("click", () => openModal({
        title: "匯入聯絡人 CSV (#50 目標形態)",
        sub: "上限 20MB / 200,000 行 + 欄位 Mapping 流程（未有）",
        body: `<div class="col-gap"><div class="card card-pad" style="border-style:dashed;text-align:center;">拖放 CSV 檔案到此（上限 20MB / 200,000 行）</div><div class="field-row"><span><code>mobile</code></span><span>→ <code>phone</code></span></div><div class="field-row"><span><code>customer_name</code></span><span>→ <code>display_name</code></span></div><div class="field-row" style="border-bottom:0;"><span><code>district_hk</code></span><span>→ <code>district</code></span></div></div>`,
        foot: `<button class="btn" type="button" data-close-modal>取消</button><button class="btn btn-primary" type="button" data-close-modal>開始匯入（示例）</button>`
      }));
      const exp = root.querySelector("#csvExportBtn");
      if (exp) exp.addEventListener("click", () => toast("已匯出聯絡人 CSV（#51 已 live，示例）"));
      const mg = root.querySelector("#mergeBtn");
      if (mg) mg.addEventListener("click", () => toast("聯絡人 Merge 功能（#52 已 live）"));
      const add = root.querySelector("#addContactBtn");
      if (add) add.addEventListener("click", () => toast("新增聯絡人表單（示例）"));
      const stg = root.querySelector("#addStageBtn");
      if (stg) stg.addEventListener("click", () => toast("自訂 Lifecycle 階段 UI (#53 未齊)"));
    }
  });

  /* ================= 4. BROADCASTS & UPSTREAM TEMPLATES ================= */
  C.registerScreen("broadcasts", {
    title: "Broadcasts & Templates",
    subtitle: "廣播群發（§6）及上游訊息範本庫（§5：15 款庫種子已入）",
    defaultSub: "list",
    render(st) {
      const sub = st.sub || "list";
      const tabs = [
        ["list", "廣播列表", 66],
        ["first", "首次引導 3 步", 68],
        ["composer", "建立 / 試發", 69],
        ["unsub", "退訂 STOP", 72],
        ["retarget", "再行銷 / 放棄追蹤", 161],
        ["templates", "範本 15 款種子", 63],
        ["tpl_editor", "範本編輯 + 手機預覽", 60],
        ["tpl_library", "場景 Script 超市", 64]
      ];
      let body = "";

      if (sub === "list") {
        body = `
          <div class="filter-toolbar">
            <div class="toolbar-group">${statusDot("live", "發送與排程 #66 已 live · 掣互動自動入對話")} ${statusDot("partial", "完整送達報告面 #120 部分")}</div>
            <button class="btn btn-sm btn-primary" type="button" data-sub="composer">＋ 建立 Broadcast</button>
          </div>
          <div class="table-wrap" style="flex:1;">
            <table class="data-table">
              <thead><tr><th>名稱</th><th>範本</th><th>受眾</th><th>人數</th><th>送達</th><th>已讀</th><th>互動</th><th>STOP</th><th>狀態</th><th>時間</th></tr></thead>
              <tbody>
                ${D.broadcasts.map((b) => `
                  <tr class="is-clickable" data-bcast="${b.id}">
                    <td><strong>${esc(b.name)}</strong></td>
                    <td><code>${esc(b.tpl)}</code></td>
                    <td>${esc(b.audience)}</td>
                    <td>${b.count}</td><td>${b.delivered}</td><td>${b.read}</td><td>${b.replied}</td><td>${b.stop}</td>
                    <td>${statusDot(b.status === "已完成" ? "live" : b.status === "已排程" ? "partial" : "missing", b.status)}</td>
                    <td class="muted">${esc(b.sentAt)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (sub === "first") {
        body = `
          <div class="page-section scroll-pane">
            <div class="note-callout gray mb-12">首次群發引導三步 ${fnTag(68)}（未有，目標形態）— 確保新客先喺自己手機試收到先群發。</div>
            <div class="grid-3">
              <div class="card card-pad"><div class="card-title">1. 加自己做測試聯絡人</div><p class="text-sm muted">輸入你嘅 WhatsApp 號碼，避免第一次直接打擾真客。</p><button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('已加入測試聯絡人（示例）')">加入 +852 9XXX XXXX</button></div>
              <div class="card card-pad"><div class="card-title">2. 檢閱並送審範本</div><p class="text-sm muted">15 款為 CRFX 庫種子，需喺你嘅 <strong>自己 WABA 帳戶</strong> 提交 Meta 審批。</p><button class="btn btn-sm" type="button" data-sub="templates">查看 15 款種子</button></div>
              <div class="card card-pad"><div class="card-title">3. 先行 Test Broadcast</div><p class="text-sm muted">Trial 帳戶都應可試發一條（#69 未有）。</p><button class="btn btn-sm" type="button" data-sub="composer">去試發 →</button></div>
            </div>
          </div>
        `;
      } else if (sub === "composer") {
        body = `
          <div class="page-section scroll-pane">
            <div class="grid-2-wide">
              <div class="card card-pad">
                <div class="card-head"><div class="card-title">建立廣播 / 排程 / Test Broadcast</div>${fnTag(66)}</div>
                <div class="kv-form"><label>活動名稱</label><input class="input" type="text" value="週五限定新品通知（示例）" /></div>
                <div class="kv-form"><label>揀範本（必須已於客 WABA Approved）</label><select class="select">${D.seedTemplates15.slice(0, 6).map((t) => `<option>${t.name} (${t.cat})</option>`).join("")}</select></div>
                <div class="kv-form"><label>受眾分眾 ${fnTag(67)}（段/標籤/屬性，深化中）</label><input class="input" type="text" value="晚市熟客 AND Opt-in = 是（約 420 人）" /></div>
                <div class="kv-form"><label>發送節奏 Pace ${fnTag(70)}（Gradual 目標形態）</label><select class="select"><option>即時全數發送</option><option>Gradual 分批：每分鐘 30 則（#70 未有）</option><option>排程指定時間發送</option></select></div>
                <div class="row-start mt-12">
                  <button class="btn" type="button" onclick="CRFX.toast('已發送 Test Broadcast 至自己手機（#69 目標形態）')">Test Broadcast 試發 (#69)</button>
                  <button class="btn btn-primary" type="button" onclick="CRFX.toast('廣播已排程（示例）')">確認排程發送</button>
                </div>
              </div>
              <div class="card card-pad">
                <div class="card-title mb-8">預覽與注意事項</div>
                <div class="phone-frame"><div class="phone-top"><span>CRFX Demo Store</span><span>WhatsApp</span></div><div class="phone-body"><div class="phone-bubble">【示例】週末下午茶精選套餐 88 折！優惠碼 TEA88，今日 23:59 前有效。<span class="phone-btn">立即預約</span><span class="phone-btn">領取優惠碼</span></div></div></div>
              </div>
            </div>
          </div>
        `;
      } else if (sub === "unsub") {
        body = `
          <div class="page-section scroll-pane">
            <div class="note-callout live mb-12">退訂處理 #72 已 live：客回覆 <code>STOP</code> 自動寫入 <code>unsubscribed_stop</code> 屬性並停止推廣群發。</div>
            <div class="card"><table class="data-table"><thead><tr><th>聯絡人</th><th>指令</th><th>時間 (示例)</th><th>狀態</th></tr></thead><tbody>
              <tr><td>張先生</td><td><code>STOP</code></td><td>2026-12-26 11:18</td><td>${statusDot("live", "已排除推廣")}</td></tr>
            </tbody></table></div>
          </div>
        `;
      } else if (sub === "retarget") {
        body = `
          <div class="page-section scroll-pane">
            <div class="grid-3">
              <div class="card card-pad"><div class="card-head"><div class="card-title">Broadcast 分析</div>${fnTag(73)}</div><p class="text-sm muted">按渠道/標籤拆解開信與互動（部分）。</p></div>
              <div class="card card-pad"><div class="card-head"><div class="card-title">再行銷 Retarget</div>${fnTag(161)}</div><p class="text-sm muted">對睇過/互動過/冇買受眾再出。注意：系統現只有「互動+idle」追擊，分唔到「冇買」（缺訂單事件源）。</p></div>
              <div class="card card-pad"><div class="card-head"><div class="card-title">商品瀏覽放棄追蹤</div>${fnTag(162)}</div><p class="text-sm muted">依賴電商事件源（Shopify/WooCommerce #126–127 未起）。</p></div>
            </div>
          </div>
        `;
      } else if (sub === "templates") {
        body = `
          <div class="filter-toolbar">
            <div class="toolbar-group">${statusDot("live", "★ 種子範本 15 款已入庫 live (#63)")}<span class="text-xs muted">重要：係我哋庫種子，去到客自己 WABA 要提交 Meta 審批先發得。</span></div>
            <button class="btn btn-sm btn-primary" type="button" data-sub="tpl_editor">打開編輯器 →</button>
          </div>
          <div class="table-wrap" style="flex:1;">
            <table class="data-table">
              <thead><tr><th>範本名稱</th><th>語言</th><th>類別</th><th>形態</th><th>核實狀態</th></tr></thead>
              <tbody>
                ${D.seedTemplates15.map((t, i) => `
                  <tr class="is-clickable" data-pick-tpl="${i}">
                    <td><code>${esc(t.name)}</code></td><td>${t.lang}</td><td>${t.cat}</td><td>${t.type}</td>
                    <td>${statusDot(i < 6 ? "partial" : "missing", t.status)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (sub === "tpl_editor") {
        const cur = D.seedTemplates15[st.selectedTplIdx] || D.seedTemplates15[0];
        body = `
          <div class="pane-layout">
            <div class="pane" style="flex:1;padding:16px 20px;overflow-y:auto;">
              <div class="row-between mb-12">
                <strong style="font-size:14px;">範本編輯器 ${fnTag(56)} ${fnTag(60)}</strong>
                <button class="btn btn-sm" type="button" onclick="CRFX.toast('AI 強化文案（#62 未有 · 預計扣 2 Credits）')">AI 強化 (扣 2 點) ${fnTag(62)}</button>
              </div>
              <div class="row-start mb-12">
                <span class="chip">標準 #56</span>
                <span class="chip">目錄 #57 (未有)</span>
                <span class="chip">輪播 0/5 #58 (未有)</span>
                <span class="chip">限時優惠 #59 (未有)</span>
                <span class="chip">互動按鈕 #65 (未有)</span>
              </div>
              <div class="kv-form"><label>範本名稱（${cur.lang} / ${cur.cat}）</label><input class="input" type="text" value="${esc(cur.name)}" /></div>
              <div class="kv-form"><label>內文（支援具名 {{name}} 及位置式 {{1}} 變數 ${fnTag(61)}）</label><textarea class="textarea" id="tplBodyEdit" rows="5">${esc(cur.body)}</textarea></div>
              <div class="kv-form"><label>互動按鈕（最多 3 個快速回覆）</label><input class="input" type="text" value="${esc(cur.btns.join(" / "))}" /></div>
              <button class="btn btn-primary" type="button" onclick="CRFX.toast('已儲存草稿並提醒需提交客帳戶 WABA 審批')">儲存並送審 (WABA)</button>
            </div>
            <div class="pane pane-subtle" style="width:340px;flex:0 0 340px;padding:16px;overflow-y:auto;">
              <div class="card-title mb-12">高像真手機預覽 (WhatsApp)</div>
              <div class="phone-frame">
                <div class="phone-top"><span>CRFX Demo Store</span><span style="font-size:10px;">線上示例</span></div>
                <div class="phone-body">
                  <div class="phone-bubble" id="tplPreviewBox">${esc(cur.body)}${cur.btns.map((b) => `<span class="phone-btn">${esc(b)}</span>`).join("")}</div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        body = `
          <div class="page-section scroll-pane">
            <div class="note-callout gray mb-12">範本庫 / 場景 Script 超市 ${fnTag(64)}（未有，目標形態）— 按餐飲、零售、美容、診所等行業一鍵套用。</div>
            <div class="grid-3">
              ${[["餐飲訂座確認包", "訂座確認 + 逾時提醒 + 滿意度草稿"], ["電商催單 / 返貨包", "新品返貨 + 派送通知 + 優惠碼"], ["診所預約包", "24h 提醒 + 改期 + 跟進問候"]].map((s) => `
                <div class="card card-pad"><div class="card-title">${s[0]}</div><p class="text-sm muted">${s[1]}</p><button class="btn btn-sm" type="button" onclick="CRFX.toast('套用 Script 包（#64 目標形態）')">套用到草稿</button></div>
              `).join("")}
            </div>
          </div>
        `;
      }

      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">${tabs.map(([k, lbl, id]) => `<button class="subtab ${sub === k ? "is-active" : ""}" data-sub="${k}">${lbl} ${fnTag(id)}</button>`).join("")}</div>
          ${body}
        </div>
      `;
    },
    bind(root, st) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("broadcasts", b.dataset.sub)));
      root.querySelectorAll("[data-bcast]").forEach((tr) => tr.addEventListener("click", () => {
        const b = D.broadcasts.find((x) => x.id === tr.dataset.bcast);
        openDrawer({
          title: b.name,
          sub: `逐人送達報告 (#71 已 live · 完整分析 #120 部分)`,
          body: `<div class="field-row"><span>發送對象</span><strong>${b.count}</strong></div><div class="field-row"><span>Delivered</span><strong>${b.delivered}</strong></div><div class="field-row"><span>Read</span><strong>${b.read}</strong></div><div class="field-row"><span>互動回覆</span><strong>${b.replied}</strong></div><div class="field-row" style="border-bottom:0;"><span>STOP 退訂</span><strong>${b.stop}</strong></div>`
        });
      }));
      root.querySelectorAll("[data-pick-tpl]").forEach((tr) => tr.addEventListener("click", () => {
        st.selectedTplIdx = Number(tr.dataset.pickTpl);
        navigate("broadcasts", "tpl_editor");
      }));
      const ed = root.querySelector("#tplBodyEdit");
      const pv = root.querySelector("#tplPreviewBox");
      if (ed && pv) ed.addEventListener("input", () => { pv.textContent = ed.value; });
    }
  });

  /* ================= 5. FLOW BUILDER / AUTOMATION (3-PANE) ================= */
  C.registerScreen("flows", {
    title: "Flow Builder / Automation",
    subtitle: "3 欄畫布・規則・範本庫（追擊 Engine 已實證 fired + delivered）",
    defaultSub: "canvas",
    render(st) {
      const sub = st.sub || "canvas";
      const tabs = [
        ["canvas", "Visual Workflow 畫布", 79],
        ["rules", "關鍵字 / 內建規則", 74],
        ["templates", "37 條範本庫", 81],
        ["chatbot", "Chatbot Builder", 82],
        ["hours", "辦公時間", 85],
        ["defaults", "預設指令版", 84]
      ];
      const nodes = {
        n1: { title: "Trigger: Broadcast 按鈕互動", sub: "客㩒「OK / Yes」+ Idle 2h", status: "live", desc: "已實證 fired + delivered（TC-CHS-02 Pass）。注意：系統分唔到客有冇買。" },
        n2: { title: "Branch: 係咪辦公時間？", sub: "檢查 #76 / #85 時間表", status: "partial", desc: "時間條件分支；假期模式與多時段編輯器深化中。" },
        n3: { title: "Action: 自動發送跟進訊息", sub: "模板 follow_up_idle_nudge", status: "live", desc: "由追擊 Engine 自動發出。" },
        n4: { title: "Action: HTTP Request Webhook", sub: "POST 通知外部系統", status: "partial", desc: "引擎已有 webhook action，builder 節點未起 (#83)。" }
      };
      const curNode = nodes[st.selectedWfNode] || nodes.n2;

      let content = "";
      if (sub === "canvas") {
        content = `
          <div class="pane-layout">
            <div class="pane pane-subtle" style="width:236px;flex:0 0 236px;">
              <div class="pane-head"><strong class="text-sm">步驟目錄 (19 步)</strong>${fnTag(80)}</div>
              <div class="pane-body">
                ${["Assign 指派", "Branch 條件分支", "Wait 等待", "Send Template 訊息", "Update Lifecycle", "Add Tag", "HTTP Request (#83)", "AI Intent Match (#75)", "Call Missed Follow-up (#157)"].map((n) => `<div class="tree-item" onclick="CRFX.toast('拖拽加入節點：${n}（#79/#80 目標形態）')"><span>${n}</span><span class="muted">＋</span></div>`).join("")}
              </div>
            </div>
            <div class="pane canvas-bg" style="flex:1;">
              <div class="row-between mb-12">
                <span class="chip">容量指標：4 / 200 步（#79 目標形態）</span>
                <div class="row-start">${statusDot("live", "追擊 Engine 已驗")}<button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('已儲存流程草稿（示例）')">發布流程</button></div>
              </div>
              <div class="wf-node ${st.selectedWfNode === "n1" ? "is-selected" : ""}" data-wf-node="n1"><div class="row-between"><strong>Trigger</strong>${statusDot("live")}</div><div class="text-xs muted">Broadcast 按鈕互動 + Idle 2h</div></div>
              <div class="wf-arrow"></div>
              <div class="wf-node ${st.selectedWfNode === "n2" ? "is-selected" : ""}" data-wf-node="n2"><div class="row-between"><strong>Branch 條件</strong>${statusDot("partial")}</div><div class="text-xs muted">係咪辦公時間？ (#76)</div></div>
              <div class="wf-arrow"></div>
              <div class="wf-branch">
                <div class="wf-node ${st.selectedWfNode === "n3" ? "is-selected" : ""}" style="margin:0;" data-wf-node="n3"><div class="row-between"><strong>Send Follow-up</strong>${statusDot("live")}</div><div class="text-xs muted">發送跟進訊息</div></div>
                <div class="wf-node ${st.selectedWfNode === "n4" ? "is-selected" : ""}" style="margin:0;" data-wf-node="n4"><div class="row-between"><strong>HTTP Request</strong>${statusDot("partial")}</div><div class="text-xs muted">POST 外部 CRM (#83)</div></div>
              </div>
            </div>
            <div class="pane" style="width:280px;flex:0 0 280px;">
              <div class="pane-head"><strong class="text-sm">Inspector 屬性</strong>${statusDot(curNode.status)}</div>
              <div class="pane-body pane-pad">
                <div class="card-title mb-8">${esc(curNode.title)}</div>
                <div class="text-xs muted mb-12">${esc(curNode.sub)}</div>
                <div class="note-callout">${esc(curNode.desc)}</div>
              </div>
            </div>
          </div>
        `;
      } else if (sub === "rules") {
        content = `
          <div class="page-section scroll-pane">
            <div class="note-callout warn mb-12">重要核實：<code>out_of_hours</code> 得範本種子，自動觸發預設規則未證已入客 workspace (#77)。拖拽重排 priority (#78) 為目標形態。</div>
            <div class="card"><table class="data-table"><thead><tr><th>優先次序 (#78)</th><th>規則名稱</th><th>類型</th><th>狀態</th></tr></thead><tbody>
              <tr><td>≡ 1</td><td>STOP 退訂自動標記</td><td>內建規則 (#77)</td><td>${statusDot("live", "已 live")}</td></tr>
              <tr><td>≡ 2</td><td>關鍵字「訂座 / 卡位」(fuzzy 0.8)</td><td>關鍵字規則 (#74)</td><td>${statusDot("live", "已 live")}</td></tr>
              <tr><td>≡ 3</td><td>AI 意圖匹配：查詢運費（扣 1 點 · 門檻 0.75）</td><td>AI Intent (#75)</td><td>${statusDot("missing", "未有")}</td></tr>
              <tr><td>≡ 4</td><td>Welcome 歡迎回覆 / OOO 非辦公</td><td>內建規則 (#77)</td><td>${statusDot("partial", "範本有 / 未武裝")}</td></tr>
            </tbody></table></div>
          </div>
        `;
      } else if (sub === "templates") {
        content = `
          <div class="page-section scroll-pane">
            <div class="note-callout gray mb-12">Workflow 範本庫（目標 37 條成流程 #81 · 未有），含未接來電自動跟進 (#157)。</div>
            <div class="grid-3">
              ${[["互動後 Idle 追擊", "已實證模式（互動+idle，唔當偵測到冇買）"], ["未接來電自動跟進 (#157)", "打入未接 → 30 秒發送 WhatsApp 跟進"], ["辦公時間自動分流", "非辦公時間留言並標記優先跟進"]].map((t) => `<div class="card card-pad"><div class="card-title">${t[0]}</div><p class="text-sm muted">${t[1]}</p><button class="btn btn-sm" type="button" data-sub="canvas">載入畫布</button></div>`).join("")}
            </div>
          </div>
        `;
      } else if (sub === "chatbot") {
        content = `<div class="page-section scroll-pane"><div class="note-callout gray">Chatbot Builder ${fnTag(82)}（未有，目標形態）：節點式對話樹、版本歷史及執行記錄。</div></div>`;
      } else if (sub === "hours") {
        content = `
          <div class="page-section scroll-pane">
            <div class="card card-pad">
              <div class="card-head"><div class="card-title">辦公時間編輯器 ${fnTag(85)}（逐日 / 多時段 / 假期模式）</div>${statusDot("partial")}</div>
              ${["星期一至五", "星期六", "星期日 / 公眾假期"].map((d) => `<div class="field-row"><strong>${d}</strong><input class="input input-sm" style="width:180px;" value="10:00 – 22:00 (HKT)" /></div>`).join("")}
            </div>
          </div>
        `;
      } else {
        content = `<div class="page-section scroll-pane"><div class="card card-pad"><div class="card-title mb-8">預設指令版 ${fnTag(84)}（部分）</div><div class="field-row"><span>訊息規則：自動將新入站設為 Open</span><input type="checkbox" checked /></div><div class="field-row" style="border-bottom:0;"><span>行為開關：回覆後自動轉 Assigned</span><input type="checkbox" checked /></div></div></div>`;
      }

      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">${tabs.map(([k, lbl, id]) => `<button class="subtab ${sub === k ? "is-active" : ""}" data-sub="${k}">${lbl} ${fnTag(id)}</button>`).join("")}</div>
          ${content}
        </div>
      `;
    },
    bind(root, st) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("flows", b.dataset.sub)));
      root.querySelectorAll("[data-wf-node]").forEach((n) => n.addEventListener("click", () => { st.selectedWfNode = n.dataset.wfNode; navigate("flows", "canvas"); }));
    }
  });

  /* ================= 6. AI CHATBOT / AGENTS (3-PANE) ================= */
  C.registerScreen("ai", {
    title: "AI Chatbot / Agents",
    subtitle: "★ Agent 本體在場，真 LLM 未接通（#86）；KB 僅檔案上載已 live（#90）",
    defaultSub: "agent",
    render(st) {
      const sub = st.sub || "agent";
      const tabs = [
        ["agent", "Agent 本體", 86],
        ["instructions", "Instructions & Prompt", 87],
        ["kb", "KB 來源系統", 90],
        ["skills", "AI Skills", 92],
        ["publish", "Review & Publish", 96],
        ["credits", "點數與成本", 107],
        ["byok", "BYOK / MCP", 109]
      ];
      let mid = "";
      if (sub === "agent") {
        mid = `
          <div class="note-callout warn mb-12">★ 核實狀態：AI Agent 本體 + 內置 4 skills 在場，但<strong>真 LLM 層未接通</strong>（等 KB r3 部署 + LLM 接駁）。</div>
          <div class="kv-form"><label>Agent 名稱</label><input class="input" value="CRFX 客服助手（示例）" /></div>
          <div class="kv-form"><label>角色／人格／支援範圍</label><textarea class="textarea" rows="3">禮貌廣東話，主要解答門市地址、運費、訂座查詢；涉及退款或投訴即轉交真人同事。</textarea></div>
          <div class="kv-form"><label>回覆前等候時間 ${fnTag(98)}（等客打完先覆）</label><select class="select"><option>3 秒（未有，目標形態）</option><option>5 秒</option><option>不等待</option></select></div>
        `;
      } else if (sub === "instructions") {
        mid = `
          <div class="note-callout gray mb-12">Instructions 骨架 ${fnTag(87)}、Prompt 範本 ${fnTag(88)}（AI 內容種子未接通，唔當已有）、Optimize 前後對照 ${fnTag(89)} 均為目標形態。</div>
          <div class="kv-form"><label>章節 1：身份與語氣（上限 1,000 字）</label><textarea class="textarea" rows="3">你是香港茶餐廳及網店客服助手...</textarea></div>
          <div class="row-start"><button class="btn btn-sm" type="button" onclick="CRFX.toast('插入 Prompt 範本（#88 未接通）')">插入 Prompt 範本</button><button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('AI Optimize 改寫前後對照（#89 目標形態 · 扣 2 點）')">AI Optimize (扣 2 點)</button></div>
        `;
      } else if (sub === "kb") {
        mid = `
          <div class="note-callout live mb-12">★ 文件上載入 KB 已 live（cap 4.0MB）。貼網址／sitemap／重同步未有（#90）。</div>
          <div class="row-between mb-12"><button class="btn btn-sm btn-primary" type="button" onclick="CRFX.toast('已選擇上載 FAQ PDF（cap 4.0MB，已 live）')">＋ 上載文件 (PDF/DOCX ≤4MB)</button><button class="btn btn-sm" type="button" disabled title="未有">＋ 貼網址 / Sitemap（未有）</button></div>
          <div class="card"><table class="data-table"><thead><tr><th>來源</th><th>類型</th><th>大小 / 優先級</th><th>狀態</th></tr></thead><tbody>
            <tr><td>FAQ_2026_HK.pdf</td><td>檔案上載</td><td>1.4 MB · 優先 1</td><td>${statusDot("live", "已 live")}</td></tr>
            <tr><td>https://demo.example.hk/pricing</td><td>網址爬取</td><td>—</td><td>${statusDot("missing", "未有")}</td></tr>
          </tbody></table></div>
          <div class="note-callout gray mt-12">KB 來源優先＋fallback 規則 ${fnTag(91)}：目標形態，檢索新路 r3 部署中。</div>
        `;
      } else if (sub === "skills") {
        mid = `
          <div class="note-callout gray mb-12">AI Skills ${fnTag(92)} 及 Suggested skills ${fnTag(93)}（AI 內容包種子未接通 live 0/0/0，唔當已有）。</div>
          <div class="grid-2"><div class="card card-pad"><strong>查詢運費與門市</strong><div class="text-xs muted mt-8">白話規則：客問運費時引用 KB #1。</div></div><div class="card card-pad"><strong>轉真人交接</strong><div class="text-xs muted mt-8">觸發：客要求退款 / 投訴（硬觸發未證已起）。</div></div></div>
        `;
      } else if (sub === "publish") {
        mid = `
          <div class="col-gap">
            <div class="card card-pad"><div class="row-between"><strong>Review 把關 ${fnTag(95)}</strong><button class="btn btn-sm" type="button" onclick="CRFX.toast('檢查完成（目標形態）')">執行檢查</button></div><div class="text-xs muted mt-8">自動檢查語氣矛盾、轉真人規則遺漏，並提供一鍵套用修正。</div></div>
            <div class="card card-pad"><div class="row-between"><strong>預設 AI Agent ${fnTag(97)}</strong><input type="checkbox" /></div><div class="text-xs muted mt-8">提示：啟用時若撞現有 Flow Builder 規則會發出警告。</div></div>
            <button class="btn btn-primary" type="button" onclick="CRFX.toast('Publish 流程為目標形態 (#96 未有)')">發布 Agent (#96)</button>
          </div>
        `;
      } else if (sub === "credits") {
        mid = `
          <div class="note-callout warn mb-12">AI 點數制 ${fnTag(107)}（credit ledger 設計有，未上 AI 面）；逐項成本標示 ${fnTag(108)}（未有）。</div>
          <div class="card"><table class="data-table"><thead><tr><th>操作項目</th><th>預計扣點 (示例)</th><th>狀態</th></tr></thead><tbody>
            <tr><td>AI 草擬回覆 (#99)</td><td>1 Credit</td><td>${statusDot("missing")}</td></tr>
            <tr><td>對話摘要 (#101)</td><td>1 Credit</td><td>${statusDot("missing")}</td></tr>
            <tr><td>Instructions Optimize (#89) / 範本強化 (#62)</td><td>2 Credits</td><td>${statusDot("missing")}</td></tr>
          </tbody></table></div>
        `;
      } else {
        mid = `
          <div class="grid-2">
            <div class="card card-pad"><div class="card-title mb-8">BYOK / 自帶 AI Key ${fnTag(109)}</div><p class="text-sm muted">設計已定、未起。現時 AI 成本行平台路。</p><input class="input w-full" placeholder="sk-... (目標形態)" disabled /></div>
            <div class="card card-pad"><div class="card-title mb-8">MCP 連接 ${fnTag(110)}</div><p class="text-sm muted">俾外部 AI 工具連入 Workspace（未有，P3）。</p><button class="btn btn-sm" type="button" disabled>產生 Endpoint（未有）</button></div>
          </div>
        `;
      }

      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">${tabs.map(([k, lbl, id]) => `<button class="subtab ${sub === k ? "is-active" : ""}" data-sub="${k}">${lbl} ${fnTag(id)}</button>`).join("")}</div>
          <div class="pane-layout">
            <div class="pane pane-subtle" style="width:200px;flex:0 0 200px;">
              <div class="pane-head"><strong class="text-sm">Agents</strong></div>
              <div class="pane-body">
                <button class="tree-item is-active" type="button"><span>客服助手 (預設)</span>${statusDot("partial")}</button>
                <button class="tree-item" type="button" onclick="CRFX.toast('新增 Agent（目標形態）')"><span>＋ 新增 Agent</span></button>
              </div>
            </div>
            <div class="pane" style="flex:1;overflow-y:auto;"><div class="pane-pad">${mid}</div></div>
            <div class="pane pane-subtle" style="width:310px;flex:0 0 310px;">
              <div class="pane-head"><strong class="text-sm">Test Panel ${fnTag(94)}</strong><button class="btn btn-sm" type="button" id="aiResetBtn">Reset</button></div>
              <div class="pane-body pane-pad" id="aiTestLog">
                <div class="bubble bubble-in" style="max-width:95%;">呢度係 Test Panel 目標形態（未有）：支援即試、出處徽章及 Reset。真 LLM 未接通。</div>
              </div>
              <div class="composer-box"><div class="row-between" style="gap:6px;"><input class="input input-sm w-full" id="aiTestInp" placeholder="輸入測試問題..." /><button class="btn btn-sm btn-primary" id="aiTestSend" type="button">試問</button></div></div>
            </div>
          </div>
        </div>
      `;
    },
    bind(root) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("ai", b.dataset.sub)));
      const send = root.querySelector("#aiTestSend");
      const inp = root.querySelector("#aiTestInp");
      const log = root.querySelector("#aiTestLog");
      if (send && inp && log) {
        send.addEventListener("click", () => {
          if (!inp.value.trim()) return;
          log.innerHTML += `<div class="bubble bubble-out" style="margin-top:8px;max-width:95%;">${esc(inp.value)}</div><div class="bubble bubble-in" style="margin-top:8px;max-width:95%;">（模擬回答 · 出處：FAQ_2026_HK.pdf）旺角店地址係彌敦道 XXX 號。<div class="text-xs muted mt-8">注意：真 LLM 未接通 (#86)</div></div>`;
          inp.value = "";
        });
      }
      const rst = root.querySelector("#aiResetBtn");
      if (rst && log) rst.addEventListener("click", () => { log.innerHTML = `<div class="bubble bubble-in" style="max-width:95%;">已重設對話。</div>`; });
    }
  });

  /* ================= 7. ANALYTICS・REPORT (FILTER BAR + STICKY TABLE) ================= */
  C.registerScreen("analytics", {
    title: "Analytics・Report",
    subtitle: "報表中心（單表 + 頂部 Filter + Sticky 表頭）",
    defaultSub: "overview",
    render(st) {
      const sub = st.sub || "overview";
      const tabs = [
        ["overview", "概覽", 111],
        ["agents", "客服表現 / Leaderboard", 112],
        ["messages", "訊息洞察", 113],
        ["lifecycle", "銷售 / Lifecycle", 114],
        ["broadcast", "Broadcast 報告", 120],
        ["auto_log", "自動化 Log", 116],
        ["bot", "Agent 分析", 117],
        ["cx", "CX 洞察 & 內部週報", 118],
        ["calls", "通話報告", 115],
        ["capi", "CAPI / ROAS", 163],
        ["weekly_digest", "週報 Email #165", 165]
      ];
      const mapNote = {
        overview: "概覽與 KPI (#111 部分)；支援範例開關 (#121)、Ask AI (#106)、每卡下載＋上一期間比較 (#122)。",
        agents: "客服表現 (#112 未有) 及 Leaderboard 頭 10 客服 (#119 未有)。現時未睇到邊個同事覆得快。",
        messages: "訊息洞察 (#113 未有)：方向 × 類別 × 送達狀態。",
        lifecycle: "銷售 / Lifecycle 報告 (#114 未有)：留意暫無訂單事件源。",
        broadcast: "Broadcast 報告 (#120 部分)：送達/已讀/互動回收面未全齊。",
        auto_log: "自動化執行 log (#116 部分)：逐動作成功 / 失敗 / 略過。",
        bot: "機械人 / Agent 分析 (#117 未有)：節點到達 / 放棄 / 版本。",
        cx: "CX 洞察 + 客服員內部週報 (#118 未有) 及關閉時情緒分析 (#104 未有)；同 #165 商戶向週報分開。",
        calls: "通話報告 (#115 未有) 及語音 AI 轉錄/情緒 (#105 未有)。",
        capi: "CAPI / ROAS 歸因報告 (#163 未有)。",
        weekly_digest: "Workspace 週報 email digest（#165 商戶向，未有 — 同 #118 內部週報分開）。"
      };
      return `
        <div class="pane" style="height:100%;">
          <div class="subtab-bar">${tabs.map(([k, lbl, id]) => `<button class="subtab ${sub === k ? "is-active" : ""}" data-sub="${k}">${lbl} ${fnTag(id)}</button>`).join("")}</div>
          <div class="filter-toolbar">
            <div class="toolbar-group">
              <select class="select input-sm"><option>近 7 日</option><option>近 30 日</option><option>本季</option></select>
              <label class="row-start text-xs"><input type="checkbox" checked /> 與上一期間比較 ${fnTag(122)}</label>
              <label class="row-start text-xs"><input type="checkbox" checked /> 範例數據預覽 ${fnTag(121)}</label>
            </div>
            <div class="toolbar-group">
              <button class="btn btn-sm" type="button" id="anAskAiBtn">Ask AI 問數 ${fnTag(106)}</button>
              <button class="btn btn-sm" type="button" onclick="CRFX.toast('匯出報表 CSV（#122 目標形態）')">匯出 CSV ${fnTag(122)}</button>
            </div>
          </div>
          <div class="pane-pad" style="border-bottom:1px solid var(--border);background:var(--bg-alt);">
            <div class="note-callout ${sub === "broadcast" || sub === "auto_log" || sub === "overview" ? "warn" : "gray"}">${mapNote[sub]}</div>
          </div>
          <div class="table-wrap" style="flex:1;">
            <table class="data-table">
              <thead><tr><th>指標 / 項目（示例數據）</th><th>本期數值</th><th>上期比較</th><th>渠道 / 備註</th><th>對應狀態</th></tr></thead>
              <tbody>
                <tr><td>入站對話量</td><td>412</td><td>+9.4%</td><td>WhatsApp</td><td>${statusDot("partial")}</td></tr>
                <tr><td>首次回覆時間（中位數）</td><td>4m 12s</td><td>-18%</td><td>#112 目標形態</td><td>${statusDot("missing")}</td></tr>
                <tr><td>自動化執行成功</td><td>184</td><td>+12%</td><td>含追擊 Engine fired+delivered</td><td>${statusDot("partial")}</td></tr>
                <tr><td>Broadcast 送達率</td><td>96.4%</td><td>+0.8%</td><td>#120 報告面部分</td><td>${statusDot("partial")}</td></tr>
                <tr><td>CSAT / CX 情緒正向率</td><td>—</td><td>—</td><td>N3 未起（#103/#104）</td><td>${statusDot("missing")}</td></tr>
                <tr><td>Weekly Recap Email (#165)</td><td>未發送</td><td>—</td><td>商戶向每週 digest</td><td>${statusDot("missing")}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    },
    bind(root) {
      root.querySelectorAll("[data-sub]").forEach((b) => b.addEventListener("click", () => navigate("analytics", b.dataset.sub)));
      const a = root.querySelector("#anAskAiBtn");
      if (a) a.addEventListener("click", () => openAskAiModal());
    }
  });
})();
