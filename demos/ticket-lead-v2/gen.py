# -*- coding: utf-8 -*-
"""Ticket/Lead mockup set generator — content pack 2026-12-31 (Research line)."""
import os
OUT = os.path.dirname(os.path.abspath(__file__))

CSS = """
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:'Inter',sans-serif; background:#f4f6f9; color:#22314d; font-size:13.5px; }
h1,h2,h3,.sg { font-family:'Space Grotesk',sans-serif; }
.app { display:flex; min-height:100vh; }
/* sidebar */
.sb { width:234px; flex:none; background:#fff; border-right:1px solid #e3e8f0; display:flex; flex-direction:column; }
.ws { margin:14px 14px 10px; border:1px solid #e3e8f0; border-radius:10px; padding:10px 12px; display:flex; align-items:center; gap:9px; cursor:pointer; }
.ws .av { width:30px; height:30px; border-radius:8px; background:#2f72f6; color:#fff; display:flex; align-items:center; justify-content:center; font-family:'Space Grotesk'; font-weight:700; font-size:14px; }
.ws .nm { font-weight:600; font-size:13.5px; } .ws .pl { font-size:11px; color:#8494ad; } .ws .cv { margin-left:auto; color:#8494ad; }
.nav { padding:4px 10px; }
.nav a { display:flex; align-items:center; gap:10px; padding:8px 10px; border-radius:8px; color:#41516e; text-decoration:none; font-size:13.5px; margin-bottom:1px; }
.nav a.on { background:#eaf1fe; color:#2f72f6; font-weight:600; }
.nav a .ct { margin-left:auto; background:#eef2f8; color:#5b6a84; font-size:11px; border-radius:999px; padding:1px 8px; }
.nav a.on .ct { background:#2f72f6; color:#fff; }
.sb .cap { padding:12px 20px 5px; font-size:10.5px; letter-spacing:.12em; color:#98a4b8; font-weight:600; }
.ch { padding:0 10px; } .ch a { display:flex; align-items:center; gap:10px; padding:7px 10px; border-radius:8px; color:#41516e; text-decoration:none; font-size:13px; }
.dot { width:8px; height:8px; border-radius:50%; flex:none; } .g{background:#22b573}.y{background:#f5a623}.gr{background:#c3ccd9}
.ch .soon { margin-left:auto; font-size:10.5px; color:#98a4b8; }
.sb .me { margin-top:auto; border-top:1px solid #eef1f6; padding:12px 16px; display:flex; gap:10px; align-items:center; }
.sb .me .av { width:30px;height:30px;border-radius:50%;background:#dce7fd;color:#2f72f6;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px; }
.sb .me .nm { font-size:13px; font-weight:600; } .sb .me .rl { font-size:11px; color:#8494ad; }
/* main */
.main { flex:1; padding:22px 26px 30px; min-width:0; }
.crumbs { font-size:12.5px; color:#8494ad; margin-bottom:6px; }
.ptitle { display:flex; align-items:center; gap:14px; margin-bottom:4px; }
.ptitle h1 { font-size:23px; font-weight:700; color:#14263f; }
.psub { color:#5b6a84; font-size:13px; margin-bottom:16px; }
.btn { display:inline-flex; align-items:center; gap:7px; border-radius:9px; padding:8px 15px; font-size:13px; font-weight:600; border:1px solid #d9e0ec; background:#fff; color:#22314d; cursor:pointer; }
.btn.pri { background:#2f72f6; border-color:#2f72f6; color:#fff; }
.btn.danger { background:#e5484d; border-color:#e5484d; color:#fff; }
.btn.sm { padding:5px 11px; font-size:12.5px; }
.btn:disabled { opacity:.45; cursor:default; }
.card { background:#fff; border:1px solid #e3e8f0; border-radius:12px; }
.pill { display:inline-flex; align-items:center; gap:6px; border-radius:999px; padding:2.5px 10px; font-size:11.5px; font-weight:600; white-space:nowrap; }
.pill i { width:6px; height:6px; border-radius:50%; background:currentColor; display:inline-block; }
.p-open { background:#eaf1fe; color:#2f72f6; } .p-prog { background:#fdf0dc; color:#a86a08; }
.p-res { background:#e2f6ec; color:#12805c; } .p-closed { background:#edf0f5; color:#5b6a84; }
.p-sub { background:#fff; border:1px solid #d9e0ec; color:#5b6a84; font-weight:500; }
.p-mode { background:#f0eafd; color:#6a3df0; } .p-off { background:#edf0f5; color:#8494ad; }
.p-promise { background:#fdecec; color:#c62f35; } .p-paused { background:#edf0f5; color:#8494ad; }
.p-on { background:#e2f6ec; color:#12805c; }
table { width:100%; border-collapse:collapse; }
th { text-align:left; font-size:11px; letter-spacing:.08em; color:#8494ad; font-weight:600; padding:10px 14px; border-bottom:1px solid #edf0f5; }
td { padding:11px 14px; border-bottom:1px solid #f2f4f8; vertical-align:middle; }
tr:last-child td { border-bottom:none; }
tr.click { cursor:pointer; } tr.click:hover td { background:#f7faff; }
.mono { font-family:'Space Grotesk'; font-weight:600; color:#2f72f6; }
.mut { color:#8494ad; } .sm { font-size:12.5px; }
.empty { text-align:center; padding:52px 20px; color:#8494ad; }
.empty .big { font-size:15px; font-weight:600; color:#41516e; margin-bottom:5px; }
.tagchip { display:inline-block; background:#eef2f8; border-radius:6px; padding:1.5px 8px; font-size:11.5px; color:#41516e; margin-right:4px; }
.note { background:#fff8e6; border:1px solid #f3dfae; color:#7a5b12; border-radius:10px; padding:10px 14px; font-size:12.5px; }
.tbd { background:#fdf3ff; border:1px dashed #c99ae8; color:#7c3aed; border-radius:8px; padding:2px 9px; font-size:11.5px; font-weight:600; display:inline-block; }
input.inp, select.inp, textarea.inp { width:100%; border:1px solid #d9e0ec; border-radius:9px; padding:9px 12px; font-size:13.5px; font-family:'Inter'; background:#fff; color:#22314d; }
textarea.inp { resize:none; line-height:1.55; }
label.fl { display:block; font-size:12px; font-weight:600; color:#41516e; margin:14px 0 6px; }
label.fl:first-child { margin-top:0; }
.radio { display:flex; gap:11px; border:1px solid #d9e0ec; border-radius:10px; padding:12px 14px; margin-bottom:9px; cursor:pointer; align-items:flex-start; }
.radio.sel { border-color:#2f72f6; background:#f4f8ff; box-shadow:0 0 0 1px #2f72f6; }
.radio .rd { width:17px; height:17px; border-radius:50%; border:2px solid #b9c4d6; flex:none; margin-top:1px; }
.radio.sel .rd { border-color:#2f72f6; background:#2f72f6; box-shadow:inset 0 0 0 3.5px #fff; }
.modalwrap { background:rgba(20,38,63,.45); min-height:100vh; display:flex; align-items:flex-start; justify-content:center; padding:44px 20px; }
.modal { background:#fff; border-radius:14px; width:640px; max-width:100%; padding:24px 26px; box-shadow:0 18px 50px rgba(20,38,63,.25); }
.modal h2 { font-size:18px; color:#14263f; margin-bottom:4px; }
.kv { display:flex; gap:8px; font-size:12.5px; } .kv b { color:#41516e; }
.grid2 { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.secttl { font-size:12px; letter-spacing:.09em; color:#8494ad; font-weight:600; margin:18px 0 9px; }
.secttl:first-child { margin-top:0; }
"""

NAV = [("Dashboard",""), ("Inbox","12"), ("Contacts",""), ("Tickets","{T}"), ("Tasks","{K}"), ("Broadcasts",""), ("Reports",""), ("AI Assistant",""), ("Settings","")]
def shell(active, crumbs, title, sub, body, tcount="5", kcount="3"):
    nav = ""
    for name, ct in NAV:
        c = ct.replace("{T}", tcount).replace("{K}", kcount)
        nav += f'<a class="{"on" if name==active else ""}" href="#">{name}{f"<span class=ct>{c}</span>" if c else ""}</a>'
    return f"""<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><title>{title} — Cuppily Console mockup</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"><style>{CSS}</style></head>
<body><div class="app">
<aside class="sb">
  <div class="ws"><div class="av">G</div><div><div class="nm">Glow Beauty 美容中心</div><div class="pl">Growth Plan</div></div><span class="cv">⌄</span></div>
  <nav class="nav">{nav}</nav>
  <div class="cap">CHANNELS</div>
  <div class="ch">
    <a href="#"><span class="dot g"></span>WhatsApp</a>
    <a href="#"><span class="dot g"></span>Facebook</a>
    <a href="#"><span class="dot y"></span>Instagram</a>
    <a href="#"><span class="dot gr"></span>LINE<span class="soon">Coming soon</span></a>
  </div>
  <div class="me"><div class="av">AM</div><div><div class="nm">CS - Amy</div><div class="rl">Agent</div></div></div>
</aside>
<main class="main">
  <div class="crumbs">{crumbs}</div>
  <div class="ptitle"><h1>{title}</h1></div>
  <div class="psub">{sub}</div>
  {body}
</main></div></body></html>"""

def pill(status):
    m = {"Open":("p-open","Open"), "In Progress":("p-prog","In Progress"), "Resolved":("p-res","Resolved"), "Closed":("p-closed","Closed")}
    cls, txt = m[status]
    return f'<span class="pill {cls}"><i></i>{txt}</span>'
def subpill(t): return f'<span class="pill p-sub">{t}</span>'
def modepill(t): return f'<span class="pill p-mode">{t}</span>'

def w(name, html):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f: f.write(html)
    print("wrote", name)

# ---------- §1 Ticket list ----------
ROWS = [
    ("TKT-20251231-0042","送貨延遲跟進","Marcus Chen","In Progress","","support","Normal","2026-12-31 09:12","CS - Amy", False, "送貨查詢","延遲"),
    ("TKT-20251231-0039","產品成份查詢","Marcus Chen","Open","Waiting Customer","support","Normal","2026-12-31 08:47","CS - Amy", False, "產品查詢","成份"),
    ("TKT-20251231-0041","預約改期","Marcus Chen","Open","Waiting Customer","support","Low","2026-12-31 09:02","CS - Ben", False, "預約","改期"),
    ("TKT-20251230-0031","月結對數跟進","— 內部票","Open","Waiting Internal","support","Normal","2026-12-30 17:20","CS Team 隊列", True, "內部跟進","對數"),
    ("TKT-20251231-0038","療程後皮膚敏感跟進","Wong Tai Mei","Open","","support","High","2026-12-31 09:02","CS - Amy", False, "投訴","產品反應"),
]
ROWCOUNT = [0]
def trow(r):
    no, title, contact, st, sub, mode, pri, created, owner, orphan, cat, subcat = r
    ROWCOUNT[0] += 1
    tbd = ' <span class="tbd" title="TBD-8">值表 TBD-8</span>' if ROWCOUNT[0] == 1 else ''
    ccell = '<span class="pill p-sub">內部票 Internal Ticket · 未連結客人</span>' if orphan else contact
    return (f'<tr class="click"><td class="mono">{no}</td><td style="font-weight:600">{title}</td><td>{ccell}</td>'
            f'<td>{pill(st)}</td><td>{subpill(sub) if sub else "<span class=mut>—</span>"}</td><td>{modepill(mode)}</td>'
            f'<td>{cat}</td><td class="sm">{subcat}</td><td>{pri}{tbd}</td><td class="mut">{created}</td><td>{owner}</td></tr>')
def guard_card(txt, off=False):
    if off:
        return f'''<div class="card" style="padding:14px 18px; margin-bottom:16px; display:flex; gap:12px; align-items:center;">
        <span class="pill p-off"><i></i>Multi-Ticket Guard: OFF</span>
        <span class="sm" style="color:#5b6a84">Guard 已關閉 — 開票嗰陣唔會再檢查現有 Open 票。開關喺 設定 → 進階。</span></div>'''
    return f'''<div class="card" style="padding:14px 18px; margin-bottom:16px; display:flex; gap:12px; align-items:center;">
    <span class="pill p-on"><i></i>Multi-Ticket Guard: ON</span>
    <span class="sm" style="color:#41516e">{txt}</span>
    <span class="sm mut" style="margin-left:auto">開關同 Auto-Close 設定喺 設定 → 進階 Mode</span></div>'''
def thead():
    return ("<tr><th>票號</th><th>Title</th><th>Contact</th><th>Status</th><th>Sub-status</th><th>Mode</th>"
            "<th>Category</th><th>Sub-Category</th><th>Priority</th><th>Created</th><th>Owner</th></tr>")
def list_page(fname, rows_html, guard, empty_note=""):
    body = f'''{guard}
    <div style="display:flex; gap:10px; margin-bottom:14px;">
      <input class="inp" style="max-width:300px" placeholder="搜尋票號 / Title / Contact…">
      <select class="inp" style="max-width:170px"><option>Status：全部</option></select>
      <select class="inp" style="max-width:170px"><option>Mode：support</option></select>
      <span style="flex:1"></span>
      <button class="btn pri">+ New Ticket</button>
    </div>
    <div class="card"><table>{thead()}{rows_html}</table>{empty_note}</div>'''
    w(fname, shell("Tickets", "Tickets", "Tickets 票列表", "Support case 列表（簡單 ticketing：CS 落票、連返客人）— Lead／Sales 係另一條線，唔喺呢版", body))

# ① 多票主態
list_page("01-tickets-multi.html", "".join(trow(r) for r in ROWS),
          guard_card("1 In Progress · 2 Waiting — 新回覆會入 In Progress 票"))
# ② 得 1 張
list_page("01b-tickets-single.html", trow(ROWS[0]),
          guard_card("1 張 Open 票 · 0 Waiting — 新回覆會入呢張票"))
# ③ Waiting = 0
rows_c = [ROWS[0], ROWS[3], ROWS[4]]
list_page("01c-tickets-nowaiting.html", "".join(trow(r) for r in rows_c),
          guard_card("1 In Progress · 0 Waiting — 暫時冇等緊客人回覆既票"))
# ④ Guard OFF
list_page("01d-tickets-guardoff.html", "".join(trow(r) for r in ROWS), guard_card("", off=True))
# ⑤ 空狀態
empty = '''<div class="empty"><div class="big">暫時未有任何票</div>
<div>客人既跟進工作會喺呢度出現。你都可以而家開第一張票。</div>
<div style="margin-top:16px"><button class="btn pri">+ New Ticket</button></div></div>'''
list_page("01e-tickets-empty.html", "", guard_card("0 張 Open 票 — 未有任何跟進票"), empty)

# ---------- §2 Ticket detail + Service Log timeline ----------
log = lambda no, ch, org, t0, t1, dur, agent, cat, close: f'''<div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 16px; margin-bottom:10px;">
  <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
    <span class="mono">{no}</span><span class="tagchip">{ch}</span><span class="tagchip">{org}</span>
    <span class="sm mut">{t0} – {t1} · 歷時 {dur}</span><span class="sm">接手：{agent}</span>
    <span style="margin-left:auto">{cat}</span></div>
  <div class="sm" style="margin-top:7px; color:#5b6a84">結案方式：{close}</div></div>'''
cat_ok = '<span class="pill p-res">AI 分類：送貨查詢 ✓ 已分類</span>'
cat_prod = '<span class="pill p-res">AI 分類：產品查詢 ✓ 已分類</span>'
cat_un = '<span class="pill p-prog">AI 分類：未確認（信心低過 0.7）</span>'
body2 = f'''
<div class="card" style="padding:18px 20px; margin-bottom:16px;">
  <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
    <span class="mono" style="font-size:17px">TKT-20251231-0044</span>
    <span style="font-size:16px; font-weight:700; color:#14263f">收到貨漏配件 — 要求回電確認補寄</span>
    {pill("In Progress")} {subpill("—")} {modepill("support")}
    <span class="tagchip">Origin: Inbound</span>
    <span style="margin-left:auto; display:flex; gap:8px;">
      <button class="btn sm">改狀態</button><button class="btn sm">轉派</button>
      <button class="btn sm">連去另一張票</button><button class="btn pri sm">+ 開 Task</button>
    </span></div>
  <div style="display:flex; gap:26px; margin-top:13px; flex-wrap:wrap;">
    <span class="kv">Contact：<b><a href="#" style="color:#2f72f6">Marcus Chen</a></b></span>
    <span class="kv">Assignee：<b>CS - Amy</b></span>
    <span class="kv">Priority：<b>Normal</b> <span class="tbd">值表 TBD-8</span></span>
    <span class="kv">Category：<b>送貨查詢</b></span>
    <span class="kv">Sub-Category：<b>漏件</b> <span class="sm mut">（AI 分類，基本大類 + 客人 custom category）</span></span>
    <span class="kv">Deal：<b>—（未掛）</b></span>
    <span class="kv">Created：<b>2026-12-31 09:12</b></span>
  </div>
</div>

<div class="card" style="padding:18px 20px; margin-bottom:16px;">
  <div class="secttl">案件內容 CASE DETAILS</div>
  <div class="grid2" style="margin-bottom:14px;">
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#8494ad; font-weight:600;">客人問緊乜 CUSTOMER'S QUESTION（原話摘要）</div>
      <div style="margin-top:6px; line-height:1.65;">「琴日收到貨，開箱發現少咗一盒替換刷頭，想知係咪漏咗。」</div></div>
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#8494ad; font-weight:600;">想做乜 期望結果 DESIRED OUTCOME</div>
      <div style="margin-top:6px; line-height:1.65;">想客服打返去確認漏發原因，安排補寄返嗰盒刷頭 — <b>唔使退整張單</b>。</div></div>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap;">
    <span class="kv">案件類型 Case Type：<b>漏件 Missing Item</b></span>
    <span class="kv">Product／Plan：<b>深層清潔療程套裝（家用版）</b> <span class="sm mut">SKU GB-DC-SET-01 · 漏配件：替換刷頭 SKU GB-BH-02</span></span>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap; margin-top:9px;">
    <span class="kv">關聯訂單：<b class="mono">ORD-20251230-118</b></span>
    <span class="kv">關聯發票：<b class="mono">INV-20251230-118</b></span>
    <span class="kv">上次工單：<b>冇</b></span>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap; margin-top:9px;">
    <span class="kv">有冇問價 Price Asked：<b>冇問價</b></span>
    <span class="kv">入線 Channel：<b>WhatsApp</b> <span class="sm mut">（轉入要求電話回撥 — 跨渠道轉入記原點）</span></span>
    <span class="kv">回電窗口 Callback Window：<b>+852 •••• ••21 · 今日 14:00–18:00 · 廣東話 · 可留言（WhatsApp 補覆）</b></span>
  </div>
</div>
<div class="card" style="padding:18px 20px; margin-bottom:16px;">
  <div class="secttl">處理狀態 HANDLING STATUS</div>
  <div class="grid2" style="margin-bottom:13px;">
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#1d7a43; font-weight:600;">已核實事實 VERIFIED FACTS</div>
      <div class="sm" style="margin-top:6px; line-height:1.7; color:#41516e;">• 訂單 ORD-20251230-118 已出貨、已簽收（物流紀錄）<br>• 客人提供開箱相：包裝入面冇替換刷頭盒</div></div>
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#b25e09; font-weight:600;">待核實問題 OPEN QUESTIONS</div>
      <div class="sm" style="margin-top:6px; line-height:1.7; color:#41516e;">• 係出貨漏發定運輸途中遺失 — 未定<br>• 出貨重量紀錄同標準重量差幾多 — 待倉務覆</div></div>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap;">
    <span class="kv">阻塞點 Blocker：<b>等倉務核實出貨重量紀錄</b></span>
    <span class="kv">等待方 Waiting On：<b>倉務</b></span>
    <span class="kv">下一步負責方：<b>CS - Amy（回電）</b></span>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap; margin-top:9px;">
    <span class="kv">處理限期 SLA Due：<b>今日 20:00 前回電</b></span>
    <span class="kv">已作承諾 Commitment：<b>今日內回電確認；屬實即免費補寄（免運費）— 喺承諾上限內，唔使 Supervisor 簽批</b></span>
  </div>
  <div class="sm" style="margin-top:11px; color:#5b6a84; line-height:1.7;"><b>核對紀錄 Verification Notes：</b>已 check 物流系統（簽收 ✓）· 已 check 訂單系統（SKU 對版 ✓）· 未 check 倉務出貨重量（等緊）<br>
  <b>回電結果 Callback Result：</b>未回電（待執行）</div>
</div>
<div class="note" style="margin-bottom:16px;"><b>分流邊界：</b>升級 Supervisor 條件 — 倉務核實「冇漏發」同客人講法有爭議嗰陣先升。轉做 Lead：<b>否</b> — 留 Support 原因：純售後補寄、客人冇購買意圖（冇問價、冇問加購）。</div>
<div style="display:flex; gap:8px; margin-bottom:14px;">
  <button class="btn pri sm">今次 Log</button><button class="btn sm">Full Record（主檔全部 Log）</button>
  <span class="sm mut" style="margin-left:8px; align-self:center">Ticket 視圖 = 所有連住既 Log 按時間排</span>
</div>
<div class="card" style="padding:18px 20px;">
  <div class="secttl">時間線 TIMELINE</div>
  <div style="border-left:2px solid #e3e8f0; margin-left:6px; padding-left:20px;">
    <div style="margin-bottom:14px;"><span class="pill p-open"><i></i>Ticket 建立</span> <span class="sm mut">2026-12-31 09:12 · 由 Log #3 開票（CS - Amy）</span></div>
    {log("LOG-20261231-0118","WhatsApp","Inbound","09:12","09:24","12 分鐘","CS - Amy", cat_ok, "idle 自動結案 — <b>auto — 客冇回覆</b>（30 分鐘 idle 到點）")}
    {log("LOG-20261231-0102","WhatsApp","Inbound","08:31","08:39","8 分鐘","CS - Ben", cat_un, "人手 close（CS - Ben 手動 Resolved）")}
    <div style="margin-bottom:14px;"><span class="pill p-prog"><i></i>狀態轉 In Progress</span> <span class="sm mut">2026-12-31 08:40 · 客人回覆，Waiting 票自動重開</span></div>
    {log("LOG-20261230-0987","WhatsApp","Inbound","2026-12-30 16:05","16:11","6 分鐘","CS - Amy", cat_ok, "idle 自動結案 — <b>auto — 客冇回覆</b>")}
    <div class="sm mut" style="padding:6px 0 2px;">▸ 仲有 9 個較早 Log（長命票摺起顯示 — 㩒展開睇全部）</div>
  </div>
</div>'''
w("02-ticket-detail.html", shell("Tickets", "Tickets / TKT-20251231-0044", "票詳情（a）回電票", "一張票既來龍去脈：連住既 Service Log、狀態點變、邊個跟", body2))

# ---------- §3a New Ticket + Guard modal ----------
modal_body = f'''
<div style="background:#f4f6f9; min-height:100vh;">
<div class="modalwrap"><div class="modal">
  <h2>開新票 — 呢位客人已經有 Open 票</h2>
  <div class="sm" style="color:#5b6a84; margin-bottom:16px;">Multi-Ticket Guard：開票之前睇下係咪跟進緊同一件事 — 連去現有票，或者照開新票。</div>
  <div class="radio sel"><div class="rd"></div><div style="flex:1">
    <div style="display:flex; gap:9px; align-items:center;"><span class="mono">TKT-20251231-0044</span><b>送貨延遲跟進</b>{pill("In Progress")}{modepill("support")}</div>
    <div class="sm mut" style="margin-top:4px;">連去呢張票 — 今次 Log 會加入呢張票既時間線</div></div></div>
  <div class="radio"><div class="rd"></div><div style="flex:1">
    <div style="display:flex; gap:9px; align-items:center;"><span class="mono">TKT-20251231-0039</span><b>產品成份查詢</b>{pill("Open")}{subpill("Waiting Customer")}{modepill("support")}</div>
    <div class="sm mut" style="margin-top:4px;">連去呢張票</div></div></div>
  <div class="radio"><div class="rd"></div><div style="flex:1">
    <div><b>照開新票</b> <span class="sm mut">（明文開新，唔連現有票）</span></div>
    <div class="sm mut" style="margin-top:4px;">預設唔剔 — 真係另一件事先揀呢個</div></div></div>
  <div class="note" style="margin:14px 0;">硬擋規則：同一個 Log + 同 Mode + 同 Category 既 Open 票唔俾開第二張；其餘多票並行照俾開。</div>
  <label class="fl">Title</label><input class="inp" value="送貨時間再確認">
  <div class="grid2">
    <div><label class="fl">Mode</label><select class="inp"><option>support</option><option>sales_lead</option></select></div>
    <div><label class="fl">Category</label><select class="inp"><option>送貨查詢</option><option>產品查詢</option></select></div>
  </div>
  <label class="fl">Assignee</label><select class="inp"><option>CS - Amy</option><option>CS - Ben</option></select>
  <div class="sm mut" style="margin-top:10px;">由 Service Log 開票：客人、渠道、對話連結同分類建議已自動帶入。Category 值名照 005b 種子清單 <span class="tbd">TBD-12</span></div>
  <div style="display:flex; gap:10px; margin-top:20px; justify-content:flex-end;">
    <button class="btn">取消</button><button class="btn pri">連去現有票</button></div>
</div></div></div>'''
w("03a-new-ticket-guard.html", f"""<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><title>開票 + Guard — mockup</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"><style>{CSS}</style></head><body>{modal_body}</body></html>""")

# ---------- §3b Orphan ticket form ----------
body3b = f'''
<div class="card" style="padding:22px 24px; max-width:760px;">
  <div style="display:flex; gap:10px; align-items:center; margin-bottom:6px;">
    <span class="pill p-sub">內部票 Internal Ticket</span><span class="sm mut">冇接觸、冇 Contact 既工作都開得 — 唔經 Multi-Ticket Guard</span></div>
  <label class="fl">Title *</label><input class="inp" value="月結對數跟進">
  <div class="grid2">
    <div><label class="fl">Mode *</label><select class="inp"><option>support</option><option>sales_lead</option></select></div>
    <div><label class="fl">來源渠道 *</label><select class="inp"><option>internal</option><option>import</option><option>system</option></select></div>
  </div>
  <div class="grid2">
    <div><label class="fl">Assignee *（唔准留空）</label><select class="inp"><option>CS Team 隊列帳戶</option><option>CS - Amy</option></select></div>
    <div><label class="fl">內部票原因 *</label><select class="inp"><option>（揀一個原因 code）</option></select>
    <div class="sm" style="margin-top:6px;"><span class="tbd">code 枚舉未定 TBD-6 — 唔估住</span></div></div>
  </div>
  <div class="note" style="margin-top:18px;">系統自動：contact_id = 空 · service_log_id = 空 · 內部票標記 = true（詳情頁會顯示，表單唔使填）。<br>
  報表口徑：內部票入工作量 + aging、唔入客人維度；SLA 計 internal deadline、唔計 FRT。系統／匯入自動開既票，assignee 落建立者／所屬隊列帳戶。</div>
  <div style="display:flex; gap:10px; margin-top:20px; justify-content:flex-end;">
    <button class="btn">取消</button><button class="btn pri">開內部票</button></div>
</div>'''
w("03b-orphan-ticket.html", shell("Tickets", "Tickets / New Ticket", "開內部票", "冇 Contact 既內部跟進工作", body3b))

# ---------- §3c Waiting reopen selector ----------
def radio_ticket(no, title, st, sub, sel, extra=""):
    return f'''<div class="radio {"sel" if sel else ""}"><div class="rd"></div><div style="flex:1">
    <div style="display:flex; gap:9px; align-items:center;"><span class="mono">{no}</span><b>{title}</b>{pill(st)}{subpill(sub) if sub else ""}</div>
    <div class="sm mut" style="margin-top:4px;">{extra}</div></div></div>'''
modal3c = f'''
<div style="background:#f4f6f9; min-height:100vh;">
<div class="modalwrap"><div class="modal">
  <h2>客人回覆咗 — 揀返邊張票</h2>
  <div class="sm" style="color:#5b6a84; margin-bottom:16px;">Marcus Chen 有多過一張 Waiting Customer 既票。揀中嗰張會轉 In Progress；<b>而家嗰張 In Progress 票會轉返 Waiting</b>。</div>
  {radio_ticket("TKT-20251231-0039","產品成份查詢","Open","Waiting Customer", True, "揀呢張 — 起新 Log 連入去，票轉 In Progress")}
  {radio_ticket("TKT-20251231-0041","預約改期","Open","Waiting Customer", False, "揀呢張 — 起新 Log 連入去，票轉 In Progress")}
  <div style="display:flex; gap:10px; margin-top:18px; justify-content:flex-end;">
    <button class="btn">遲啲先揀</button><button class="btn pri">確認重開</button></div>
  <div class="divider" style="height:1px; background:#edf0f5; margin:22px 0;"></div>
  <div class="secttl">其他狀態（同一個選擇器既分支）</div>
  <div class="grid2">
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <b class="sm">得一張 Waiting（Waiting = 1）</b>
      <div class="sm mut" style="margin-top:5px;">選擇器<b>唔出</b> — 全自動：起新 Log → 連票 → 票轉 In Progress。</div></div>
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <b class="sm">冇 Waiting 票（Waiting = 0）</b>
      <div class="sm mut" style="margin-top:5px;">冇候選 — 回覆照起新 Log；冇票就唔連，唔會彈任何選擇器。</div></div>
  </div>
</div></div></div>'''
w("03c-waiting-selector.html", f"""<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><title>Waiting 重開選擇器 — mockup</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"><style>{CSS}</style></head><body>{modal3c}</body></html>""")

# ---------- §4 Closing ----------
body4 = f'''
<div class="grid2" style="grid-template-columns:1.25fr 1fr; align-items:start;">
<div class="card" style="padding:20px 22px;">
  <div class="secttl">今次接觸 LOG 摘要</div>
  <div style="display:flex; gap:22px; flex-wrap:wrap;">
    <span class="kv">客人：<b>Marcus Chen</b></span><span class="kv">渠道：<b>WhatsApp</b></span>
    <span class="kv">Mode：<b>support</b></span><span class="kv">歷時：<b>12 分鐘</b></span>
  </div>
  <div class="note" style="margin-top:16px;">⏱ Idle 計時：最後一次客戶向活動起計 30 分鐘到點（內部動作唔重置個鐘）。每 5 分鐘 sweep 檢核一次，到期行 Closing — 遲 3–5 分鐘屬正常。</div>
  <div class="secttl">將會發出既 CLOSING MSG（照 close 嗰刻 mode + language 自動揀）</div>
  <div style="display:flex; gap:9px; align-items:center; margin-bottom:9px;">
    <span class="mono">TC-002</span><span class="tagchip">Support</span><span class="tagchip">繁體中文 ZH-HK</span>
    <span class="pill p-on">預設模板</span>
    <button class="btn sm" style="margin-left:auto">揀另一條模板</button></div>
  <div style="border:1px solid #e3e8f0; border-radius:10px; padding:14px 16px; line-height:1.65; background:#fbfcfe;">
    多謝你既查詢。你既跟進票號係 <b>TKT-20251231-0042</b>，我哋會按呢張票繼續跟進；如果之後有任何需要，隨時再聯絡我哋。</div>
  <div class="sm mut" style="margin-top:8px;">連住 Open Ticket 嗰陣，模板帶票號 + 引用句（唔齋出個號）。呢條模板 <b>冇</b> requires_callback — 唔會自動起 Task。</div>
  <div style="display:flex; gap:10px; margin-top:20px; justify-content:flex-end;">
    <button class="btn">取消（返去繼續傾）</button><button class="btn pri">確認 Close</button></div>
</div>
<div class="card" style="padding:20px 22px;">
  <div class="secttl">如果揀既模板有承諾回電</div>
  <div style="display:flex; gap:9px; align-items:center; margin-bottom:9px;">
    <span class="mono">TC-007</span><span class="pill p-promise">requires_callback</span></div>
  <div class="sm" style="line-height:1.65; color:#41516e;">揀咗呢類模板，close 嗰陣系統會<b>自動起一張 Follow-up Task</b>（預設 due：下一個工作日 business hours 結束前，agent 可改）。</div>
  <div class="secttl">FALLBACK 模板（冇模板揀中嗰陣）</div>
  <div style="border:1px dashed #d9e0ec; border-radius:10px; padding:13px 15px; line-height:1.65; color:#5b6a84;">
    多謝你既查詢，呢個對話先到呢度。如果之後有任何需要，隨時再聯絡我哋。</div>
  <div class="sm mut" style="margin-top:8px;">Fallback 唔含承諾語句、requires_callback 恆 false、永遠唔觸發自動起 Task。</div>
</div></div>'''
w("04-closing.html", shell("Inbox", "Inbox / Closing", "結束今次接觸（Closing）", "Log 結束嗰陣既流程面 — idle 自動到點，或者 agent 手動 close", body4))

# ---------- §5 Tasks ----------
trows = [
    ("回電俾 Marcus Chen 確認送貨時間","Closing 模板 TC-007 自動起（Promise）","CS - Amy","下一個工作日 20:00 前","待辦","TKT-20251231-0042","Marcus Chen",""),
    ("補寄電子收據","人手建立","CS - Ben","今日 18:00","待辦","TKT-20251231-0039","Marcus Chen",""),
    ("跟進合約簽署進度","由 Ticket 產生","Sales - Ken","2026-12-28 12:00","Overdue","TKT-20251229-0018","Wong Tai Mei","p-prog"),
    ("舊查詢回覆確認","Promise 自動起","CS - Amy","2026-12-20 20:00","Stale（過期超過 7 日）","TKT-20251220-0007","Chan Siu Ming","p-closed"),
]
def trow5(r):
    title, src, asg, due, st, tkt, contact, cls = r
    pcls = {"待辦":"p-open","Overdue":"p-promise"}.get(st, cls or "p-closed")
    return (f'<tr class="click"><td style="font-weight:600">{title}</td><td class="sm">{src}</td><td>{asg}</td>'
            f'<td>{due}</td><td><span class="pill {pcls}"><i></i>{st}</span></td>'
            f'<td class="mono">{tkt}</td><td>{contact}</td></tr>')
body5 = f'''
<div style="display:flex; gap:10px; margin-bottom:14px;">
  <input class="inp" style="max-width:300px" placeholder="搜尋 Task…">
  <select class="inp" style="max-width:170px"><option>狀態：全部</option></select>
  <span style="flex:1"></span><button class="btn pri">+ 新增 Task</button>
</div>
<div class="note" style="margin-bottom:14px;">Task 淨做提醒／回電 — Task 本身唔產生任何物件、唔可以直接產生 Ticket。完整狀態值名 <span class="tbd">TBD-5 未定死</span>，今版照內容稿用語出。</div>
<div class="card"><table>
<tr><th>Task 標題</th><th>來源</th><th>Assignee</th><th>Due</th><th>狀態</th><th>連住既 Ticket</th><th>Contact</th></tr>
{"".join(trow5(r) for r in trows)}</table></div>
<div class="secttl" style="margin-top:20px;">TASK 詳情（㩒入一行）</div>
<div class="card" style="padding:18px 20px; max-width:760px;">
  <div style="display:flex; gap:10px; align-items:center;"><b style="font-size:15px;">回電俾 Marcus Chen 確認送貨時間</b><span class="pill p-open"><i></i>待辦</span>
  <span style="margin-left:auto; display:flex; gap:8px;"><button class="btn sm">改 Due</button><button class="btn sm">改 Assignee</button><button class="btn pri sm">完成</button></span></div>
  <div style="display:flex; gap:26px; margin-top:12px; flex-wrap:wrap;">
    <span class="kv">來源票：<b class="mono">TKT-20251231-0042</b></span>
    <span class="kv">Contact：<b>Marcus Chen</b></span>
    <span class="kv">Due：<b>下一個工作日 20:00 前</b></span>
    <span class="kv">建立來源：<b>系統自動 — Closing 模板 TC-007（requires_callback）觸發</b></span>
  </div>
  <div class="sm" style="margin-top:11px; color:#5b6a84; line-height:1.6;">內容：客人要求聽日送貨前先電話確認時間。Promise Guard 規則：唔用硬擋發送；模板標 requires_callback 先算 Promise。普通禮貌結語（例如「如有需要歡迎再聯絡我哋」）絕對唔標做 Promise。過期超過 7 日自動轉 Stale、移出主待辦、保留紀錄唔刪除。</div>
</div>'''
w("05-tasks.html", shell("Tasks", "Tasks", "Tasks 任務列表", "執行／提醒單位 — 邊個要喺幾時做邊樣嘢", body5))

# ---------- §6 Contact ----------
def contact_page(fname, stage_label, is_lead):
    if is_lead:
        tabs = '''<button class="btn pri sm">Service Logs (4)</button><button class="btn sm">Tasks (2)</button>
        <span class="sm mut" style="align-self:center">Tickets 頁籤按 Lead 顯示規則收起（票照開得、照計數）</span>'''
        banner = '''<div class="note" style="margin-bottom:14px;">你而家睇緊既係 <b>Lead 視圖</b>：Orders、Points、Surveys 頁籤俾呢個階段收起咗；Ticket / Service 頁籤預設唔顯示（係顯示規則，唔係冇資料）。</div>'''
        profile_extra = '''<div class="secttl">LEAD 資料</div>
        <div class="kv" style="margin-bottom:6px;">來源 Source：<b>Advertisement（QR-1024）</b></div>
        <div class="kv" style="margin-bottom:6px;">Lead Score：<b>—</b> <span class="pill p-sub">Phase 2 實作</span></div>
        <div class="kv">興趣產品：<b>深層清潔療程</b></div>'''
        title_note = "Lead 視圖"
    else:
        tabs = '''<button class="btn pri sm">Service Logs (4)</button><button class="btn sm">Tickets (1)</button><button class="btn sm">Tasks (2)</button><button class="btn sm">Orders (3)</button><button class="btn sm">Points</button><button class="btn sm">Surveys</button>'''
        banner = '''<div class="note" style="margin-bottom:14px; background:#eefaf3; border-color:#bfe8d2; color:#14532d;">你而家睇緊既係 <b>Customer 視圖</b>：Orders、Points、Surveys 頁籤喺呢個階段會顯示返。</div>'''
        profile_extra = '''<div class="secttl">CUSTOMER 資料</div>
        <div class="kv" style="margin-bottom:6px;">客戶編號：<b>CUST-00871</b></div>
        <div class="kv" style="margin-bottom:6px;">購買記錄：<b>3 張訂單</b></div>
        <div class="kv" style="margin-bottom:6px;">合約：<b>療程套票（至 2027-06）</b></div>
        <div class="kv">付款方式：<b>信用卡 ••42</b></div>'''
        title_note = "Customer 視圖"
    logs = "".join(f'''<div style="display:flex; gap:10px; padding:10px 2px; border-bottom:1px solid #f2f4f8; align-items:center;">
      <span class="mono">{n}</span><span class="tagchip">{c}</span><span class="sm mut">{t}</span>
      <span class="sm">{s}</span><span class="pill p-res" style="margin-left:auto">已完結</span></div>''' for n, c, t, s in [
        ("LOG-20261231-0118","WhatsApp","今日 09:12","送貨延遲查詢"),
        ("LOG-20261231-0102","WhatsApp","今日 08:31","產品成份查詢"),
        ("LOG-20261230-0987","WhatsApp","昨日 16:05","預約改期")])
    body = f'''
{banner}
<div style="display:grid; grid-template-columns:330px 1fr; gap:16px; align-items:start;">
  <div>
    <div class="card" style="padding:18px 20px; margin-bottom:14px;">
      <div style="display:flex; gap:12px; align-items:center;">
        <div style="width:46px;height:46px;border-radius:50%;background:#dce7fd;color:#2f72f6;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;">MC</div>
        <div><div style="font-size:16.5px; font-weight:700; color:#14263f;">Marcus Chen</div>
        <div class="sm mut">+852 •••• ••21 · marcus@example.com</div></div>
        <span class="pill p-prog" style="margin-left:auto"><i></i>{stage_label}</span></div>
      <div class="sm" style="margin-top:9px;"><span class="tbd">階段顯示名對位未定 TBD-2 — 今版照 enum 出</span>
      <span class="tbd">頁籤清單對位 TBD-3（Surveys vs Loyalty）</span></div>
      <div style="margin-top:10px;"><span class="tagchip">VIP 潛力</span><span class="tagchip">廣告 QR 入線</span></div>
      {profile_extra}
    </div>
    <div class="card" style="padding:16px 20px;">
      <div class="secttl">歸因 ATTRIBUTION（可摺起）</div>
      <div class="sm" style="line-height:1.75; color:#41516e;">
      <b>First-Touch</b> <span class="pill p-sub">Write-Once</span><br>
      時間 2026-12-28 21:04 · 渠道 WhatsApp · 來源 advertisement · ref QR-1024<br>
      <b>Last-Touch</b> <span class="mut">（僅帶新歸因參數時更新）</span><br>
      時間 2026-12-31 09:12 · 渠道 WhatsApp · 來源 advertisement · ref QR-1024<br>
      <span class="mut">冇歸因參數嗰陣：source = organic、ref = 空；缺 ref 永遠唔擋訊息入線。歸因第一期 capture、第二期先出報表。</span></div>
    </div>
  </div>
  <div class="card" style="padding:16px 20px;">
    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">{tabs}</div>
    <div class="secttl">LATEST 3 — 最近 SERVICE LOGS</div>
    {logs}
    <div class="secttl">階段紀錄</div>
    <div class="sm" style="color:#5b6a84; line-height:1.7;">2026-12-28 21:04 由 Subscriber 轉入而家呢個階段（系統自動 · 首次入線）· 每格階段記 stage_entered_at + 誰改／由邊格去邊格／原因 <span class="tbd">入格條件 TBD-4</span></div>
  </div>
</div>'''
    w(fname, shell("Contacts", f"Contacts / Marcus Chen", f"Contact — {title_note}", "一位客人既主檔全貌：資料、歸因、佢既 Log／Ticket／Task", body))
contact_page("06-contact-lead.html", "LEAD", True)
contact_page("06b-contact-customer.html", "CUSTOMER", False)

# ---------- §7 Reports ----------
def kpi(title, big, unit, note):
    return f'''<div class="card" style="padding:18px 20px;">
    <div class="sm" style="color:#8494ad; font-weight:600;">{title}</div>
    <div style="font-family:'Space Grotesk'; font-size:34px; font-weight:700; color:#14263f; margin:7px 0 3px;">{big} <span style="font-size:15px; color:#8494ad;">{unit}</span></div>
    <div class="sm mut" style="line-height:1.55;">{note}</div></div>'''
bars = ""
for name, pct, color in [("送貨查詢",42,"#2f72f6"),("產品查詢",27,"#6a9bf8"),("其他",16,"#b9c4d6"),("投訴",9,"#e5484d"),("未確認",6,"#f5a623")]:
    bars += f'''<div style="display:flex; align-items:center; gap:10px; margin-bottom:9px;">
    <span class="sm" style="width:74px;">{name}</span>
    <div style="flex:1; background:#eef2f8; border-radius:6px; height:15px;"><div style="width:{pct}%; background:{color}; height:15px; border-radius:6px;"></div></div>
    <span class="sm" style="width:36px; text-align:right;">{pct}%</span></div>'''
body7 = f'''
<div class="grid2" style="grid-template-columns:1fr 1fr; margin-bottom:16px;">
  {kpi("FRT — 首次回覆時間（平均）","3 分 24 秒","示例數","Agent 第一次回覆 − 客人入 msg；<b>剔除 auto-ack</b>，自動回覆唔計、要真人回覆。")}
  {kpi("AHT — 平均處理時間","18 分鐘","示例數","全部 Ticket 處理時間總和 ÷ Ticket 數量（開始處理 → Resolved）；<b>剔除 Waiting Customer 暫停段</b>。")}
</div>
<div class="grid2" style="grid-template-columns:1.4fr 1fr; align-items:start;">
  <div class="card" style="padding:18px 20px;">
    <div class="sm" style="color:#8494ad; font-weight:600; margin-bottom:13px;">全量 CATEGORY 分佈（所有 Log，含冇票 Log）</div>
    {bars}
    <div class="sm mut" style="line-height:1.6;">AI 只喺 Log close 嗰陣分類一次；信心 ≥ 0.7 自動套用、&lt; 0.7 入「未確認」唔入正式分佈；揀唔到落 Other／未分類。Tenant 月上限 10,000 次、爆額自動降級規則分類。全部係示例數。</div>
  </div>
  <div>
    {kpi("TICKET 解決率","86%","示例數","已解決 Ticket 佔比（spec A1 口徑）；內部票唔入客人維度、獨立計數。")}
    <div class="card" style="padding:16px 20px; margin-top:16px;">
      <div class="sm" style="color:#8494ad; font-weight:600; margin-bottom:9px;">工作量總數（分欄顯示）</div>
      <div class="sm" style="line-height:1.8; color:#41516e;">全部 Log：<b>1,284</b>（示例）<br>
      已剔除（唔入 KPI 均數）：共用身份 12 · 內部票備註 8 · 內部測試 5<br>
      內部票總數（Admin 月度可見）：<b>23</b>（示例）</div>
      <div class="sm mut" style="margin-top:7px;">時間基準：一律 elapsed time。FCR／CSAT 報表留 Phase 2。</div>
    </div>
  </div>
</div>'''
w("07-reports.html", shell("Reports", "Reports / CS 報表", "CS 報表 — 第一期四項", "俾 CS 管理睇服務表現：FRT／AHT／Category 分佈／Ticket 解決率（唔多唔少）", body7))

# ---------- §8 Settings ----------
def tpl(no, name, mode, lang, isdef, promise, paused=False):
    pr = '<span class="pill p-paused">Paused (Guard OFF)</span>' if (promise and paused) else ('<span class="pill p-promise">requires_callback</span>' if promise else '')
    df = '<span class="pill p-on">預設 · 生效中</span>' if isdef else ''
    return f'''<div style="padding:11px 14px; border-bottom:1px solid #f2f4f8; {"background:#f4f8ff;" if isdef else ""}">
    <div style="display:flex; gap:8px; align-items:center;"><span class="mono">{no}</span><b class="sm">{name}</b></div>
    <div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;"><span class="tagchip">{mode}</span><span class="tagchip">{lang}</span>{df}{pr}</div></div>'''
def settings_page(fname, guard_off):
    head_pill = '<span class="pill p-off"><i></i>Promise Guard: OFF (Auto-Task Disabled)</span>' if guard_off else '<span class="pill p-on"><i></i>Promise Guard: On</span>'
    banner = '''<div class="note" style="margin-bottom:14px;">Promise Guard 而家係<b>關閉</b>：揀到承諾回電模板都<b>唔會</b>自動建立 Follow-up Task。右欄進階設定已收起／停用，要開返去進階 Mode。</div>''' if guard_off else ''
    adv = '''<div class="card" style="padding:15px 18px; margin-top:16px; opacity:.55;">
      <div style="display:flex; align-items:center;"><b>進階 Mode — Promise Guard 設定</b><span class="pill p-off" style="margin-left:9px">已停用（Guard OFF）</span><span class="mut" style="margin-left:auto">▸ 展開</span></div>
      <div class="sm mut" style="margin-top:7px;">Guard 開關／Auto-Create Follow-up／Promise 標記規則／Follow-up 預設 due — 全部停用中。</div></div>''' if guard_off else '''<div class="card" style="padding:15px 18px; margin-top:16px;">
      <div style="display:flex; align-items:center;"><b>進階 Mode — Promise Guard 設定</b><span class="mut" style="margin-left:auto">▾ 已展開（示範）· 日常預設收起</span></div>
      <div class="grid2" style="margin-top:12px;">
        <div class="sm" style="line-height:2;">Promise Guard 開關：<b>開</b><br>Auto-Create Follow-up Task：<b>開</b><br>Follow-up 預設 due：<b>下一個工作日 business hours 結束前</b></div>
        <div class="sm" style="line-height:2;">Promise 標記規則：<b>模板標 requires_callback 先算</b><br>其餘 24 格設定：<b>安全預設行緊</b>（idle 30 分鐘／auto-close 72 小時／AI 門檻 0.7／月上限 10,000 次…）</div>
      </div></div>'''
    body = f'''
<div style="display:flex; gap:10px; align-items:center; margin-bottom:14px;">{head_pill}
  <span class="sm mut">日常入嚟先見模板清單 + 內容 + Preview；精調嘢入進階 Mode</span>
  <span style="margin-left:auto; display:flex; gap:8px;"><button class="btn">Cancel</button><button class="btn pri">Save Changes</button></span></div>
{banner}
<div style="display:grid; grid-template-columns:300px 1fr 300px; gap:16px; align-items:start;">
  <div class="card" style="overflow:hidden;">
    <div style="display:flex; gap:6px; padding:12px 14px 4px;">
      <button class="btn pri sm">Support</button><button class="btn sm">Sales Lead</button></div>
    <div style="display:flex; gap:6px; padding:8px 14px 10px;">
      <button class="btn sm">All Languages</button><button class="btn sm">EN</button><button class="btn pri sm">ZH-HK</button></div>
    <div class="secttl" style="padding:0 14px;">繁體中文 (ZH-HK)</div>
    {tpl("TC-002","一般完結","Support","ZH-HK", True, False, guard_off)}
    {tpl("TC-007","承諾回電","Support","ZH-HK", False, True, guard_off)}
    {tpl("TC-015","等待客人回覆","Support","ZH-HK", False, False, guard_off)}
    {tpl("TC-016","合約跟進完結","Support","ZH-HK", False, False, guard_off)}
    <div class="secttl" style="padding:10px 14px 0;">ENGLISH (EN)</div>
    {tpl("TC-001","General closing","Support","EN", False, False, guard_off)}
    {tpl("TC-008","Callback promise","Support","EN", False, True, guard_off)}
    {tpl("TC-011","Waiting for customer","Support","EN", False, False, guard_off)}
    {tpl("TC-020","Contract follow-up close","Support","EN", False, False, guard_off)}
    <div class="sm mut" style="padding:11px 14px;">守門：任何場景至少有一條可用模板 — 最後一條刪唔到（fallback 守門）。編號示例。</div>
  </div>
  <div class="card" style="padding:18px 20px;">
    <div style="display:flex; gap:8px; align-items:center;">
      <span class="mono" style="font-size:15px;">TC-002</span><b>一般完結</b>
      <span class="pill p-on">預設 · 生效中</span>
      <span style="margin-left:auto; display:flex; gap:6px;"><button class="btn pri sm">中文 ZH-HK</button><button class="btn sm">English</button></span></div>
    <label class="fl">模板內容</label>
    <textarea class="inp" rows="4">多謝你既查詢。你既跟進票號係 [票號]，我哋會按呢張票繼續跟進；如果之後有任何需要，隨時再聯絡我哋。</textarea>
    <div style="margin-top:10px; display:flex; gap:7px; flex-wrap:wrap; align-items:center;">
      <span class="sm mut">變數：</span><span class="tagchip">客人姓名</span><span class="tagchip">票號</span><span class="tagchip">公司名</span>
      <span class="tbd">變數符號寫法 TBD-1 未定 — 唔跟舊 mockup 嗰款，定咗先落真符號</span></div>
    <div style="margin-top:14px; display:flex; gap:8px; align-items:center;">
      <span class="pill p-sub">requires_callback：否</span>
      <span class="sm mut">連住 Open Ticket 嗰陣帶票號 + 引用句（唔齋出個號）</span></div>
  </div>
  <div class="card" style="padding:16px 18px;">
    <div class="secttl">PREVIEW（恆常可見）</div>
    <div style="background:#e9f5ee; border-radius:12px; padding:14px 12px;">
      <div style="background:#fff; border-radius:9px; padding:11px 13px; line-height:1.6; box-shadow:0 1px 3px rgba(20,38,63,.08);">
      多謝你既查詢。你既跟進票號係 <b>TKT-20251231-0042</b>，我哋會按呢張票繼續跟進；如果之後有任何需要，隨時再聯絡我哋。
      <div class="sm mut" style="text-align:right; margin-top:5px;">09:41 ✓✓</div></div>
      <div class="sm mut" style="text-align:center; margin-top:10px;">WhatsApp 預覽 · Marcus Chen 視角</div>
    </div>
  </div>
</div>
{adv}'''
    w(fname, shell("Settings", "Settings / Closing 模板", "設定 — Closing 模板 + Promise Guard", "Zero-Config：安全預設開箱即用；日常見清單同內容，精調入進階", body))
settings_page("08-settings.html", False)
settings_page("08b-settings-guardoff.html", True)

# ---------- §10 Portal AI Assistant ----------
body10 = f'''
<div style="display:grid; grid-template-columns:1fr 400px; gap:16px; align-items:start;">
<div class="card" style="padding:18px 20px;">
  <div class="secttl">同 ASSISTANT 對話</div>
  <div style="display:flex; flex-direction:column; gap:12px;">
    <div style="align-self:flex-end; background:#2f72f6; color:#fff; border-radius:13px; border-bottom-right-radius:4px; padding:10px 14px; max-width:75%;">幫我睇下 Marcus Chen 嗰幾張票，而家咩狀態？</div>
    <div style="align-self:flex-start; background:#f2f5fa; border-radius:13px; border-bottom-left-radius:4px; padding:12px 15px; max-width:85%; line-height:1.65;">
      <b>摘要（唯讀直做）</b>：Marcus Chen 有 3 張 Open 票 — 0042 送貨延遲（In Progress）、0039 成份查詢同 0041 改期（兩張 Waiting Customer）。風險提示：0041 已經等咗超過 1 日。<br>
      <span class="mut sm">呢類摘要、查數、草擬係直做，唔使確認；草稿唔算寫入，未確認唔會出街、唔會改任何紀錄。</span></div>
    <div style="align-self:flex-end; background:#2f72f6; color:#fff; border-radius:13px; border-bottom-right-radius:4px; padding:10px 14px; max-width:75%;">幫 0042 開張 Task，聽日 20:00 前回電確認送貨時間。</div>
    <div style="align-self:flex-start; background:#fff; border:1.5px solid #2f72f6; border-radius:13px; padding:13px 15px; max-width:85%;">
      <b>預覽 — 確認後先寫入</b>
      <div class="sm" style="line-height:1.7; margin-top:6px; color:#41516e;">新 Task：回電俾 Marcus Chen 確認送貨時間<br>Assignee：CS - Amy · Due：聽日 20:00 前<br>連住：<span class="mono">TKT-20251231-0044</span></div>
      <div style="display:flex; gap:8px; margin-top:10px;"><button class="btn pri sm">確認開 Task</button><button class="btn sm">改一改</button><button class="btn sm">取消</button></div>
      <div class="sm mut" style="margin-top:8px;">開錯可以關／刪，會入 audit。套模板<b>發送</b>嗰種動作發出不可撤回，要喺確認嗰下睇清。</div>
    </div>
    <div style="align-self:flex-start; background:#f2f5fa; border-radius:13px; border-bottom-left-radius:4px; padding:12px 15px; max-width:85%; line-height:1.65;">
      <b>主動建議（唔使等你問）</b>：你個 tenant 未設定 Promise Guard 既 Follow-up 預設 due — 我照安全預設草擬咗一版（下一個工作日結束前），要唔要睇下草稿？
      <div style="display:flex; gap:8px; margin-top:9px;"><button class="btn sm">睇草稿</button><button class="btn sm">唔使</button></div></div>
  </div>
  <div style="display:flex; gap:9px; margin-top:16px;">
    <input class="inp" placeholder="打指令俾 Assistant…（例如：幫我開票、摘要、草擬回覆）">
    <button class="btn pri">送出</button></div>
</div>
<div>
  <div class="card" style="padding:16px 18px; margin-bottom:14px;">
    <div class="secttl">三級邊界（版面要分得出）</div>
    <div class="sm" style="line-height:1.75; color:#41516e;">
    <span class="pill p-on">唯讀直做</span> 摘要、查漏斗、風險提示、草擬回覆／Closing Msg、主動 suggest setup 同草擬設定 — 直做唔使確認<br>
    <span class="pill p-prog">確認後寫</span> 開 Ticket、開 Task、改跟進時間、套模板發送 — 預覽 + 確認先寫入<br>
    <span class="pill p-promise">硬閘 + audit</span> 群發、合併 Contact、改歸因 — Assistant 一律唔准繞過、唔准代其他角色落指令（改歸因淨 Finance／Admin 行專用路）</div>
  </div>
  <div class="card" style="padding:16px 18px;">
    <div class="secttl">AUDIT 提示</div>
    <div class="sm" style="line-height:1.8; color:#41516e;">✓ 09:32 Assistant 開咗 Task（經你確認）— 已入 audit log<br>
    ✓ 09:15 Assistant 草擬 Closing Msg — 草稿，未寫入任何紀錄</div>
    <div class="sm mut" style="margin-top:7px;">第一期範圍：唯讀 + 草稿 + 確認後簡單寫入。群發／合併／歸因跟返所屬功能期數（多數 Phase 2）。</div>
  </div>
</div></div>'''
w("10-assistant.html", shell("AI Assistant", "AI Assistant", "Portal AI Assistant — 第一期", "主要操作介面之一：日常操作經佢做，仲會主動 suggest setup 同草擬", body10))

# ---------- §0 Flow index ----------
flowbox = lambda t, d: f'''<div style="border:1.5px solid #2f72f6; border-radius:11px; padding:12px 15px; background:#f4f8ff; min-width:200px; flex:1;">
  <b style="color:#14263f;">{t}</b><div class="sm mut" style="margin-top:3px; line-height:1.5;">{d}</div></div>'''
arrow = '<div style="align-self:center; color:#2f72f6; font-size:19px; font-weight:700;">→</div>'
body0 = f'''
<div class="card" style="padding:20px 22px; margin-bottom:16px;">
  <div class="secttl">主 FLOW — 一次客人接觸點行</div>
  <div style="display:flex; gap:10px; flex-wrap:wrap;">
    {flowbox("① 客人入線","WhatsApp / FB / IG 訊息到 → 起 Service Log")}
    {arrow}
    {flowbox("② 對話進行","agent 處理；Assistant 可摘要、草擬、開票（§10）")}
    {arrow}
    {flowbox("③ 要跟進 → 開票","Guard 查現有 Open 票：連現有／開新（§3a）；冇 Contact 開內部票（§3b）")}
    {arrow}
    {flowbox("④ 票詳情跟進","時間線睇齊 Log；開 Task 做提醒（§2／§5）")}
  </div>
  <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
    {flowbox("⑤ 接觸結束 Closing","idle 30 分鐘自動／手動 close；照 mode + 語言揀模板（§4）；承諾模板自動起 Task")}
    {arrow}
    {flowbox("⑥ 客人回覆重開","得 1 張 Waiting 全自動重開；多過 1 張出選擇器（§3c）")}
    {arrow}
    {flowbox("⑦ 票 Resolved → Closed","auto-close 72 小時（安全預設）；狀態 pill 全圖統一")}
    {arrow}
    {flowbox("⑧ 數據入報表","Log close 行 AI 分類；FRT／AHT／分佈／解決率（§7）")}
  </div>
</div>
<div class="grid2">
  <div class="card" style="padding:18px 20px;">
    <div class="secttl">畫面清單（今輪）</div>
    <div class="sm" style="line-height:2; color:#41516e;">
    §1 票列表 × 5 狀態（多票／得 1 張／Waiting=0／Guard OFF／空狀態）<br>
    §2 票詳情 + Service Log 時間線（今次 Log／Full Record 雙視圖）<br>
    §3a 開票 + Guard 彈出 · §3b 內部票表單 · §3c Waiting 重開選擇器（連 =0／=1 分支）<br>
    §4 Closing 面（模板預覽／Promise 提示／fallback）<br>
    §5 Task 列表 + 詳情 · §6 Contact（Lead 態／Customer 態兩版）<br>
    §7 CS 報表四項 · §8 設定（模板清單／編輯／Preview + 進階 + Guard OFF 版）<br>
    §10 Portal AI Assistant 第一期（三級邊界 + 預覽確認卡）</div>
  </div>
  <div class="card" style="padding:18px 20px;">
    <div class="secttl">留位唔估（TBD — 內容稿 §12）</div>
    <div class="sm" style="line-height:2; color:#41516e;">
    TBD-1 模板變數符號（§8 標留位、冇跟舊 mockup 款）<br>
    TBD-2 Lifecycle 顯示名（§6 pill 照 enum 出）· TBD-3 頁籤 Surveys vs Loyalty<br>
    TBD-4 Stage 入格條件 · TBD-5 Task 狀態全表 · TBD-6 orphan_reason code<br>
    TBD-8 Priority 值表（§1／§2 標住）· TBD-12 Category 值名照 005b<br>
    §9 Welcome／CSAT = Phase 2 保留，今輪唔畫</div>
  </div>
</div>'''
w("00-flow.html", shell("Tickets", "Mockup Set", "Ticket／Lead Mockup — Flow 總覽", "一套連 flow 既 mockup：畫面之間點行、狀態點轉（內容底稿 2026-12-31）", body0))

# ---------- §2b Ticket detail (b) price inquiry / boundary ----------
body2b = f'''
<div class="card" style="padding:18px 20px; margin-bottom:16px;">
  <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
    <span class="mono" style="font-size:17px">TKT-20251231-0045</span>
    <span style="font-size:16px; font-weight:700; color:#14263f">問療程套票價錢同現貨</span>
    {pill("Open")} {subpill("—")} {modepill("support")}
    <span class="tagchip">Origin: Inbound</span>
    <span style="margin-left:auto; display:flex; gap:8px;">
      <button class="btn sm">改狀態</button><button class="btn sm">轉派</button>
      <button class="btn sm">連去另一張票</button><button class="btn pri sm">+ 開 Task</button>
    </span></div>
  <div style="display:flex; gap:26px; margin-top:13px; flex-wrap:wrap;">
    <span class="kv">Contact：<b><a href="#" style="color:#2f72f6">Wong Tai Mei</a></b></span>
    <span class="kv">Assignee：<b>CS - Ben</b></span>
    <span class="kv">Priority：<b>Normal</b></span>
    <span class="kv">Category：<b>產品查詢</b></span>
    <span class="kv">Sub-Category：<b>其他</b> <span class="sm mut">（AI 分類）</span></span>
    <span class="kv">Deal：<b>—（未掛）</b></span>
    <span class="kv">Created：<b>2026-12-31 09:02</b></span>
  </div>
</div>
<div class="card" style="padding:18px 20px; margin-bottom:16px;">
  <div class="secttl">案件內容 CASE DETAILS</div>
  <div class="grid2" style="margin-bottom:14px;">
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#8494ad; font-weight:600;">客人問緊乜 CUSTOMER'S QUESTION（原話摘要）</div>
      <div style="margin-top:6px; line-height:1.65;">「想問深層清潔療程套票（12 次）幾錢？有冇現貨？同我之前買開嗰款有咩分別？」</div></div>
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#8494ad; font-weight:600;">想做乜 期望結果 DESIRED OUTCOME</div>
      <div style="margin-top:6px; line-height:1.65;">想知啱唔啱用、幾錢；啱既話可以而家落訂。</div></div>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap;">
    <span class="kv">案件類型 Case Type：<b>使用教學 How-to</b> <span class="sm mut">（問分別／啱唔啱用嗰部分）</span></span>
    <span class="kv">Product／Plan：<b>深層清潔療程套票（12 次）</b> <span class="sm mut">SKU GB-PKG-12</span></span>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap; margin-top:9px;">
    <span class="kv">關聯訂單：<b class="mono">ORD-20251118-052</b> <span class="sm mut">（舊款購買紀錄）</span></span>
    <span class="kv">關聯發票：<b class="mono">INV-20251118-052</b></span>
    <span class="kv">上次工單：<b>TKT-20251229-0018（療程條款確認）</b></span>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap; margin-top:9px;">
    <span class="kv">有冇問價 Price Asked：<b>有問價</b> <span class="sm mut">— 問緊套票（12 次）價目 + 現貨；唔係核對已報價（未出過 quote）</span></span>
    <span class="kv">入線 Channel：<b>Facebook</b></span>
    <span class="kv">係咪現有客：<b>係</b> <span class="sm mut">（買過舊款）</span></span>
  </div>
</div>
<div class="card" style="padding:18px 20px; margin-bottom:16px;">
  <div class="secttl">處理狀態 HANDLING STATUS</div>
  <div class="grid2" style="margin-bottom:13px;">
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#1d7a43; font-weight:600;">已核實事實 VERIFIED FACTS</div>
      <div class="sm" style="margin-top:6px; line-height:1.7; color:#41516e;">• 套票（12 次）現貨：有（庫存系統）<br>• 客人係現有客，舊款係 6 次裝（訂單紀錄）</div></div>
    <div style="border:1px solid #e3e8f0; border-radius:10px; padding:13px 15px;">
      <div class="sm" style="color:#b25e09; font-weight:600;">待核實問題 OPEN QUESTIONS</div>
      <div class="sm" style="margin-top:6px; line-height:1.7; color:#41516e;">• 客人會唔會問批量／多套折扣 — 未問到<br>• 落訂時間 — 客人未講明</div></div>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap;">
    <span class="kv">阻塞點 Blocker：<b>冇</b></span>
    <span class="kv">等待方 Waiting On：<b>客人覆</b></span>
    <span class="kv">下一步負責方：<b>CS - Ben（照價目表回覆）</b></span>
  </div>
  <div style="display:flex; gap:26px; flex-wrap:wrap; margin-top:9px;">
    <span class="kv">處理限期 SLA Due：<b>今日內回覆</b></span>
    <span class="kv">已作承諾 Commitment：<b>冇</b></span>
  </div>
  <div class="sm" style="margin-top:11px; color:#5b6a84; line-height:1.7;"><b>核對紀錄 Verification Notes：</b>已 check 庫存系統（現貨 ✓）· 已 check 客人訂單紀錄（舊款 6 次裝 ✓）</div>
</div>
<div class="note" style="margin-bottom:16px;"><b>分流邊界：</b>購買意圖 Buying Intent — <b>純查價 + 問現貨／分別</b>（暫留 Support）。轉做 Lead 旗標：<b>否</b> — 交接原因 Handoff Reason：客人只問單套價錢同現貨、未問批量／折扣／部署時間，照價目表喺 Support 答得晒；如果客人轉問批量、折扣或者企業採購，先轉 Lead 俾 Sales 接手（下一步：出報價單）。升級 Supervisor 條件：客人要求價目表以外既折扣嗰陣。</div>
<div style="display:flex; gap:8px; margin-bottom:14px;">
  <button class="btn pri sm">今次 Log</button><button class="btn sm">Full Record（主檔全部 Log）</button>
  <span class="sm mut" style="margin-left:8px; align-self:center">Ticket 視圖 = 所有連住既 Log 按時間排</span>
</div>
<div class="card" style="padding:18px 20px;">
  <div class="secttl">時間線 TIMELINE</div>
  <div style="border-left:2px solid #e3e8f0; margin-left:6px; padding-left:20px;">
    <div style="margin-bottom:14px;"><span class="pill p-open"><i></i>Ticket 建立</span> <span class="sm mut">2026-12-31 09:02 · 由 Log 開票（CS - Ben）</span></div>
    {log("LOG-20251231-0105","Facebook","Inbound","09:02","進行中","—","CS - Ben", cat_prod, "未結案（等客人覆）")}
  </div>
</div>'''
w("02b-ticket-detail-price.html", shell("Tickets", "Tickets / TKT-20251231-0045", "票詳情（b）問價票", "問價／分流邊界版 — 睇得出幾時留 Support、幾時轉 Lead", body2b))
