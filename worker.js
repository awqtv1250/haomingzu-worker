// 好名租 haomingzu.com — Cloudflare Worker (single file)
// 二级域名出租 + 域名导购。已正式开通，/api/check 实时查询可租状态。

const HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>二级域名出租 ¥9.9/年起 · NAS/家庭服务器域名 — 好名租 haomingzu.com</title>
<meta name="description" content="好名租提供 xxx.yunzu.de、xxx.haomingzu.top 二级域名出租：6位及以上普通名解析版 ¥9.9/年、NS版 ¥19.9/年；6位以下短名精品 ¥99–299/年，中文面板、NAS/家庭服务器可用、合规巡查。另有 Spaceship 等海外域名注册导购。">
<meta name="keywords" content="二级域名出租,子域名出租,NAS域名,家庭服务器域名,NS委托,Cloudflare子域名,海外服务器域名">
<meta name="google-site-verification" content="IHvLH0yjsnTYIwHkH76lW5b4bez8pvnEerDKXuz0qXk"><link rel="canonical" href="https://haomingzu.com/">
<meta property="og:type" content="website">
<meta property="og:title" content="好名租 haomingzu.com — 二级域名出租">
<meta property="og:description" content="解析版 ¥9.9/年，NS版 ¥19.9/年。两后缀可选：.yunzu.de / .haomingzu.top。">
<meta property="og:url" content="https://haomingzu.com/">
<meta property="og:image" content="https://haomingzu.com/og.svg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" hreflang="zh-CN" href="https://haomingzu.com/">
<link rel="alternate" hreflang="en" href="https://haomingzu.com/en">
<link rel="alternate" hreflang="es" href="https://haomingzu.com/es">
<link rel="alternate" hreflang="x-default" href="https://haomingzu.com/">
<meta name="robots" content="index,follow">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #f6f7fb; --card: #ffffff; --text: #1a1d26; --muted: #5b6172;
    --accent: #2563eb; --accent-dark: #1d4ed8; --border: #e3e6ef;
    --ok: #15803d; --warn: #b45309; --bad: #b91c1c;
  }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  .wrap { max-width: 960px; margin: 0 auto; padding: 0 16px; }
  header { background: linear-gradient(135deg, #1e3a8a, #2563eb); color: #fff; padding: 48px 0 40px; text-align: center; }
  header h1 { font-size: 34px; letter-spacing: 1px; }
  header .domain { font-size: 15px; opacity: .85; margin-top: 4px; }
  header p.slogan { margin-top: 14px; font-size: 16px; opacity: .95; }
  .badge { display: inline-block; margin-top: 16px; background: rgba(255,255,255,.16); border: 1px solid rgba(255,255,255,.4); border-radius: 999px; padding: 4px 14px; font-size: 13px; }
  section { margin: 28px 0; }
  h2 { font-size: 22px; margin-bottom: 14px; }
  .card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 22px; }
  .search-row { display: flex; gap: 10px; flex-wrap: wrap; }
  .search-row input { flex: 1 1 180px; min-width: 0; padding: 13px 14px; font-size: 16px; border: 1px solid var(--border); border-radius: 10px; outline: none; }
  .search-row input:focus { border-color: var(--accent); }
  .search-row select { padding: 13px 10px; font-size: 15px; border: 1px solid var(--border); border-radius: 10px; background: #fff; max-width: 100%; }
  .search-row button { padding: 13px 26px; font-size: 16px; font-weight: 600; color: #fff; background: var(--accent); border: 0; border-radius: 10px; cursor: pointer; }
  .search-row button:hover { background: var(--accent-dark); }
  #result { margin-top: 16px; padding: 14px 16px; border-radius: 10px; font-size: 15px; display: none; word-break: break-all; }
  #result.ok { display: block; background: #f0fdf4; border: 1px solid #bbf7d0; color: var(--ok); }
  #result.warn { display: block; background: #fffbeb; border: 1px solid #fde68a; color: var(--warn); }
  #result.bad { display: block; background: #fef2f2; border: 1px solid #fecaca; color: var(--bad); }
  .hint { margin-top: 12px; font-size: 13px; color: var(--muted); }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 16px; }
  .price-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 22px; }
  .price-card.hot { border-color: var(--accent); box-shadow: 0 6px 24px rgba(37,99,235,.12); }
  .price-card h3 { font-size: 18px; }
  .price { font-size: 30px; font-weight: 700; color: var(--accent); margin: 10px 0 4px; }
  .price small { font-size: 14px; font-weight: 400; color: var(--muted); }
  .price-card ul { list-style: none; margin-top: 12px; font-size: 14px; color: var(--muted); }
  .price-card li { padding: 4px 0 4px 20px; position: relative; }
  .price-card li::before { content: "✓"; position: absolute; left: 0; color: var(--ok); }
  .tag { display: inline-block; font-size: 12px; background: #eff6ff; color: var(--accent); border-radius: 999px; padding: 2px 10px; margin-left: 8px; vertical-align: 2px; }
  .guide-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 22px; }
  .guide-card h3 { font-size: 18px; margin-bottom: 8px; }
  .guide-card p { font-size: 14px; color: var(--muted); }
  .guide-card .go { display: inline-block; margin-top: 14px; padding: 9px 20px; background: var(--accent); color: #fff; border-radius: 8px; font-size: 14px; font-weight: 600; }
  .guide-card .go:hover { background: var(--accent-dark); text-decoration: none; }
  .compliance { border: 1px solid #fecaca; background: #fff7f7; border-radius: 14px; padding: 22px; }
  .compliance h2 { color: var(--bad); }
  .compliance p, .compliance li { font-size: 14.5px; }
  .compliance ul { margin: 10px 0 10px 20px; }
  .compliance li { padding: 3px 0; }
  .faq details { background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; margin-bottom: 12px; }
  .faq summary { font-weight: 600; cursor: pointer; font-size: 15.5px; }
  .faq details p { margin-top: 10px; font-size: 14.5px; color: var(--muted); }
  footer { margin-top: 40px; padding: 28px 0 36px; border-top: 1px solid var(--border); text-align: center; font-size: 13.5px; color: var(--muted); }
  footer p { padding: 3px 0; }

  .buy-btn { display: block; margin-top: 16px; padding: 11px 20px; background: var(--accent); color: #fff; border-radius: 10px; font-size: 15px; font-weight: 600; text-align: center; }
  .buy-btn:hover { background: var(--accent-dark); text-decoration: none; }
  .modal-overlay { position: fixed; inset: 0; background: rgba(15,23,42,.55); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 100; }
  .modal-overlay.open { display: flex; }
  .modal-card { position: relative; background: #fff; border-radius: 16px; max-width: 500px; width: 100%; max-height: 92vh; overflow-y: auto; padding: 28px 24px 22px; box-shadow: 0 20px 60px rgba(0,0,0,.25); }
  .modal-close { position: absolute; top: 10px; right: 14px; border: 0; background: none; font-size: 26px; line-height: 1; color: var(--muted); cursor: pointer; padding: 4px; }
  .modal-card h3 { font-size: 21px; margin-bottom: 6px; padding-right: 28px; }
  .modal-plan { font-size: 13.5px; color: var(--accent); font-weight: 600; margin-bottom: 10px; }
  .modal-card > p { font-size: 14.5px; color: var(--muted); }
  .modal-example { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 12px 14px; margin: 14px 0; font-size: 15px; text-align: center; word-break: break-all; }
  .modal-options { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; }
  .modal-option { display:block; border: 1px solid var(--border); border-radius: 12px; padding: 14px; text-decoration:none; color:inherit; cursor:pointer; } .modal-option:hover{border-color:var(--accent)}
  .modal-option.hot { border-color: var(--accent); box-shadow: 0 6px 24px rgba(37,99,235,.12); }
  .modal-option h4 { font-size: 15px; }
  .modal-option .mprice { font-size: 22px; font-weight: 700; color: var(--accent); margin: 4px 0; }
  .modal-option .mprice small { font-size: 13px; font-weight: 400; color: var(--muted); }
  .modal-option p { font-size: 13px; color: var(--muted); }
  .modal-actions { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
  .modal-actions button, .modal-actions a { display:block; text-align:center; text-decoration:none; padding: 12px 16px; font-size: 15px; font-weight: 600; border-radius: 10px; cursor: pointer; border: 1px solid var(--accent); }
  .modal-actions .primary { background: var(--accent); color: #fff; }
  .modal-actions .primary:hover { background: var(--accent-dark); }
  .modal-actions .ghost { background: #fff; color: var(--accent); }
  .modal-actions .skip { background: none; border: 0; color: var(--muted); font-weight: 400; padding: 6px; }
  .modal-note { margin-top: 12px; font-size: 12.5px; color: var(--muted); }
  @media (max-width: 560px) {
    .modal-options { grid-template-columns: 1fr; }
    .modal-card { padding: 24px 18px 18px; }
  }
  @media (max-width: 560px) {
    header { padding: 36px 0 30px; }
    header h1 { font-size: 27px; }
    .search-row button { flex: 1 1 100%; }
    .search-row select { flex: 1 1 100%; }
  }
</style>
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","name":"好名租","url":"https://haomingzu.com/","description":"二级域名出租，解析版 ¥9.9/年，NS版 ¥19.9/年，不能备案，须用海外服务器"},{"@type":"Product","name":"好名租二级域名","description":"xxx.yunzu.de、xxx.haomingzu.top 二级域名出租，中文面板或NS委托","offers":[{"@type":"Offer","name":"解析版","price":"9.9","priceCurrency":"CNY","availability":"https://schema.org/InStock"},{"@type":"Offer","name":"NS版","price":"19.9","priceCurrency":"CNY","availability":"https://schema.org/InStock"},{"@type":"Offer","name":"短名精品","price":"99","priceCurrency":"CNY","availability":"https://schema.org/InStock"}]},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"能用来备案吗？","acceptedAnswer":{"@type":"Answer","text":"不能。二级域名无法单独ICP备案，国内服务器会被拦截，请用海外服务器。"}},{"@type":"Question","name":"解析版和NS版怎么选？","acceptedAnswer":{"@type":"Answer","text":"只指向服务器选解析版¥9.9/年；想自己用Cloudflare等DNS服务商管理记录选NS版¥19.9/年，MX除外。"}},{"@type":"Question","name":"付款后怎么开通？","acceptedAnswer":{"@type":"Answer","text":"付款后联系admin@haomingzu.com，告知订单号、想要的名字和版本，人工发码后到客户后台绑定开通。"}}]}]}</script><script async src="https://www.googletagmanager.com/gtag/js?id=G-7MS4PGCP2K"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-7MS4PGCP2K")</script></head>
<body>
<div style="text-align:right;padding:10px 18px;font-size:14px"><strong>中文</strong> · <a href="/en">English</a> · <a href="/es">Español</a> · <a href="https://haomingzu.com/panel" style="display:inline-block;background:#2563eb;color:#fff;padding:6px 14px;border-radius:8px;text-decoration:none;font-weight:600">客户后台</a></div>
<header>
  <div class="wrap">
    <h1>好名租 · 二级域名出租 ¥9.9/年起</h1>
    <div class="domain">haomingzu.com</div>
    <p class="slogan">好记的二级域名，NAS、博客、小站都能用，租一年只要一杯奶茶钱</p>
    <span class="badge">2 个出租后缀 · 中文面板 · 合规巡查</span>
  </div>
</header>

<main class="wrap">
  <section>
    <h2>查一下你的好名字</h2>
    <div class="card">
      <div class="search-row">
        <input id="name" type="text" placeholder="输入想要的名字，如 xiaoming2026" maxlength="32" autocomplete="off" autocapitalize="none" spellcheck="false">
        <select id="suffix" aria-label="选择后缀">
          <option value=".yunzu.de">.yunzu.de</option>
          <option value=".haomingzu.top">.haomingzu.top</option>
        </select>
        <button id="query" type="button">查询</button>
      </div>
      <div id="result" role="status"></div>
      <p class="hint">名字 6–32 位为普通名：解析版 ¥9.9/年、NS版 ¥19.9/年；6 位以下（3–5 位）为短名精品 ¥99–299/年。支持字母、数字、连字符。</p>
    </div>
  </section>

  <section>
    <h2>价格</h2>
    <div class="grid">
      <div class="price-card">
        <h3>解析版</h3>
        <div class="price">¥9.9<small> / 年</small></div>
        <ul>
          <li>适用于 6 位及以上普通名（6–32 位）</li><li>中文面板管理 A / AAAA / CNAME / TXT 记录</li>
          <li>适合家庭宽带、NAS（公网IP变化时在面板更新A/AAAA）</li>
          <li>适合个人博客、小站、测试环境</li>
          <li>联系邮箱接收到期/违规通知，续费同价</li>
        </ul>
        <a class="buy-btn" href="https://afdian.com/a/haomingzu" data-plan="解析版 ¥9.9/年">购买解析版</a>
      </div>
      <div class="price-card hot">
        <h3>NS版<span class="tag">推荐</span></h3>
        <div class="price">¥19.9<small> / 年</small></div>
        <ul>
          <li>适用于 6 位及以上普通名（6–32 位）</li><li>NS 委托，自己用 Cloudflare 等任意 DNS 服务商管理</li>
          <li>除 MX 外可加任意记录类型，不受面板限制</li>
          <li>适合进阶用户、需要完整 DNS 控制权</li>
          <li>联系邮箱接收到期/违规通知，续费同价</li>
        </ul>
        <a class="buy-btn" href="https://afdian.com/a/haomingzu" data-plan="NS版 ¥19.9/年">购买 NS版</a>
      </div>
      <div class="price-card">
        <h3>短名 / 精品名</h3>
        <div class="price">¥99–299<small> / 年</small></div>
        <ul>
          <li>6 位以下短名（3–5 位）、常用词、双拼等稀缺名字</li>
          <li>解析版与 NS版 均可，按名字定价</li>
          <li>先到先得，租期内独占</li>
          <li>续费同价，不坐地起价</li>
        </ul>
        <a class="buy-btn" href="https://afdian.com/a/haomingzu" data-plan="短名 / 精品名 ¥99–299/年">购买短名</a>
      </div>
    </div>
    <p class="hint">已正式开通：查到可租名字后付款，付款后联系 admin@haomingzu.com（告知订单号、名字、版本）人工发码，再到客户后台绑定开通，先到先得。</p>
    <div class="card" style="margin-top:16px;border:2px solid #2563eb;background:#eff6ff">
      <h3 style="margin-top:0">付款后怎么开通？</h3>
      <p style="margin:0;line-height:1.9">付款后联系 <a href="mailto:admin@haomingzu.com"><strong>admin@haomingzu.com</strong></a>，告知爱发电订单号、想要的名字和版本，我们人工发码；拿到码后点右上角 <a href="/panel"><strong>「客户后台」</strong></a> 绑定开通。不懂再联系 <a href="mailto:admin@haomingzu.com">admin@haomingzu.com</a>。</p>
    </div>
  </section>

  <section>
    <h2>同名邮箱加购</h2>
    <p>租 xxx.yunzu.de，可加购 xxx@yunzu.de 同名邮箱：收件版 ¥9.9/年（转发收信），收发版 ¥39/年（能收能发）。开通为人工处理，付款前请先联系 admin@haomingzu.com 确认可开通状态。域名违规，邮箱一起封。<a href="/email">邮箱详情</a></p>
  </section>

  <section>
    <h2>想要自己的一级域名？</h2>
    <div class="grid">
      <div class="guide-card">
        <h3>Spaceship</h3>
        <p>Namecheap 旗下新锐注册商，.com 首年常有优惠码，支持支付宝人民币付款，续费价格透明。适合第一次买一级域名的新手。</p>
        <a class="go" href="https://www.spaceship.com/" target="_blank" rel="noopener">去 Spaceship 看看</a>
        <p class="hint">当前为官网链接。</p>
      </div>
      <div class="guide-card">
        <h3>先租后买</h3>
        <p>不确定要不要长期做站？先用 ¥9.9/年的二级域名跑起来，流量和内容稳定了，再升级自己的一级域名也不迟，解析切换几分钟搞定。</p>
        <a class="go" href="https://www.spaceship.com/" target="_blank" rel="noopener">了解一级域名</a>
        <p class="hint">当前为官网链接。</p>
      </div>
    </div>
  </section>

  <section class="compliance">
    <h2>合规使用说明</h2>
    <p>好名租仅提供二级域名解析服务，不提供 ICP 备案服务，解析须指向中国大陆以外服务器。租用即视为同意以下规则：</p>
    <ul>
      <li><strong>禁止用途：</strong>赌博及变相博彩（含云购、一元购/一元夺宝、拆卡、抽卡、盲盒抽奖、竞猜、棋牌捕鱼等以小博大玩法）、色情、诈骗、钓鱼仿冒、侵犯知识产权、垃圾信息（Spam）及其他违反法律法规的用途；违者先警告限期整改，逾期停解析、封号且不退款，严重违法立即停解析。</li>
      <li><strong>禁止中转/转卖API额度：</strong>禁止中转、转卖第三方 API 额度/Token 及绕过第三方平台规则的服务（如打折Token、API中转批发）；违者先警告限期整改，逾期停解析、封号且不退款。</li>
      <li><strong>禁止私开邮箱：</strong>所有版本（含 NS 版）禁止在所租域名及其子域自行设置 MX 记录或私开邮箱；邮箱只能开通本站同名邮箱加购。巡查发现先警告并限期删除，逾期未删或再犯，停解析、封号且不退款。</li>
      <li><strong>检测机制：</strong>本站实行自动巡查 + 人工审核，包括保留/品牌词拦截、内容关键词巡查与威胁情报比对。</li>
      <li><strong>违规处理：</strong>疑似违规先警告并限期整改；逾期未改或重复违规，封号、删除解析且不退款。</li>
      <li><strong>严重违法：</strong>钓鱼诈骗、赌博及变相博彩等严重违法用途，一经确认立即停解析，再行通知，并保留证据配合有关部门。</li>
      <li><strong>责任归属：</strong>域名下内容的法律责任由租用者自行承担。</li>
    </ul>
    <p>发现违规站点或误判申诉，请联系投诉邮箱：<a href="mailto:admin@haomingzu.com">admin@haomingzu.com</a>，我们将在 24 小时内处理。</p>
  </section>

  <section class="faq">
    <h2>常见问题</h2>
    <details>
      <summary>二级域名和一级域名有什么区别？</summary>
      <p>一级域名如 example.com 需要在注册商购买并每年续费；二级域名如 xiaoming.yunzu.de 是在我们的域名下划出的子域名，价格便宜、开通快，但所有权归本站，你获得的是租期内的独占使用权。</p>
    </details>
    <details>
      <summary>解析版和 NS版 怎么选？</summary>
      <p>只想把域名指向服务器、NAS 或家庭设备，选解析版 ¥9.9/年，用中文面板点几下就行；想自己用 Cloudflare 等 DNS 服务商管理记录（MX除外），选 NS版 ¥19.9/年。</p>
    </details>
    <details>
      <summary>能用来备案吗？</summary>
      <p>不能。二级域名无法单独 ICP 备案，二级域名无法单独备案，国内服务器会被拦截，请用海外服务器。</p>
    </details>
    <details>
      <summary>到期了会怎么样？</summary>
      <p>绑定时留的联系邮箱用于到期/违规通知，请同时留意后台显示的到期日。过期未续费将暂停解析，保留期内续费可恢复；长期未续费的名字会释放回池中重新出租。</p>
    </details>
    <details>
      <summary>怎么开通？</summary>
      <p>已正式开通：上方查到可租名字后付款，付款后联系 admin@haomingzu.com 人工发码（告知订单号、名字、版本），再到右上角「客户后台」绑定开通。不懂联系 admin@haomingzu.com。</p>
    </details>
  </section>
</main>


<div class="modal-overlay" id="email-modal" role="dialog" aria-modal="true" aria-labelledby="email-modal-title">
  <div class="modal-card">
    <button class="modal-close" id="email-modal-close" type="button" aria-label="关闭">×</button>
    <h3 id="email-modal-title">顺手配个同名邮箱？</h3>
    <p class="modal-plan" id="email-modal-plan"></p>
    <p>域名和邮箱一个名字，好记又专业，别人一看就知道是你的站：</p>
    <div class="modal-example">租 <strong>xxx.yunzu.de</strong>，邮箱就是 <strong>xxx@yunzu.de</strong></div>
    <div class="modal-options">
      <a class="modal-option" href="https://afdian.com/a/haomingzu" data-addon="收件版 ¥9.9/年">
        <h4>收件版</h4>
        <div class="mprice">¥9.9<small> / 年</small></div>
        <p>转发收信到你现有邮箱，注册账号、收通知都够用。</p>
      </a>
      <a class="modal-option hot" href="https://afdian.com/a/haomingzu" data-addon="收发版 ¥39/年">
        <h4>收发版<span class="tag">推荐</span></h4>
        <div class="mprice">¥39<small> / 年</small></div>
        <p>能收能发，用自己的域名邮箱正式对外联系。</p>
      </a>
    </div>
    <p>跟域名同名好记，一个名字全搞定。域名违规，邮箱一起封，请合规使用。</p>
    <div class="modal-actions">
      <a class="primary" href="https://afdian.com/a/haomingzu" data-addon="收件版 ¥9.9/年">加购收件版 ¥9.9/年，去付款</a>
      <a class="ghost" href="https://afdian.com/a/haomingzu" data-addon="收发版 ¥39/年">加购收发版 ¥39/年，去付款</a>
      <a class="skip" href="https://afdian.com/a/haomingzu" data-addon="暂不需要">暂不需要，直接去付款</a>
    </div>
    <p class="modal-note">点任意按钮都会跳转爱发电付款。<strong>付款后联系 admin@haomingzu.com 人工发码（告知订单号、名字、版本）→ 到客户后台绑定开通</strong>；加购了同名邮箱的，一并告知所选版本。不懂再联系 <a href="mailto:admin@haomingzu.com">admin@haomingzu.com</a>。</p>
  </div>
</div>

<footer>
  <div class="wrap">
    <p>好名租 haomingzu.com · 二级域名出租与域名导购</p>
    <p>联系与投诉：<a href="mailto:admin@haomingzu.com">admin@haomingzu.com</a></p>
    <p>爱发电：<a href="https://afdian.com/a/haomingzu">afdian.com/a/haomingzu</a></p>
    <p><a href="/guide">域名导购</a> · <a href="/subdomain">二级域名</a> · <a href="/nas">NAS外网访问</a> · <a href="/ns-cloudflare">NS委托Cloudflare</a> · <a href="/vs">二级vs一级</a> · <a href="/email">同名邮箱</a> · <a href="/faq">常见问题</a> · <a href="/privacy">隐私政策</a> · <a href="/terms">服务条款</a></p>
    <p>请合规使用，违规将按合规说明处理。© 2026 haomingzu.com</p>
  </div>
</footer>

<script>
(function () {
  var RESERVED = [
    "www", "admin", "api", "mail", "ftp", "ns", "ns1", "ns2", "dns", "cdn",
    "blog", "shop", "store", "support", "help", "test", "demo", "root",
    "system", "haomingzu", "haoming", "abuse", "postmaster", "webmaster"
  ];
  var BLOCKED = [
    "alipay", "wechat", "weixin", "bank", "gov", "taobao", "tmall", "jd",
    "qq", "baidu", "tencent", "alibaba", "apple", "google", "microsoft",
    "paypal", "visa", "mastercard", "police", "gongan", "casino", "bet",
    "gambling", "porn", "sex", "xxx", "phishing", "login-verify",
    "zhifubao", "yinhang", "duchang", "bocai", "seqing", "zhapian"
  ];

  var input = document.getElementById("name");
  var suffix = document.getElementById("suffix");
  var result = document.getElementById("result");
  var button = document.getElementById("query");

  function show(kind, text) {
    result.className = kind;
    result.textContent = text;
  }

  function query() {
    if (window.gtag) gtag("event", "check_name", {suffix: suffix.value});
    var name = input.value.trim().toLowerCase();
    var full = name + suffix.value;
    if (!name) {
      show("bad", "请先输入想要的名字。");
      return;
    }
    if (!/^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(name)) {
      show("bad", "格式不对：需 3–32 位（6 位及以上普通价，6 位以下短名精品价），只用小写字母、数字、连字符，且不能以连字符开头或结尾。");
      return;
    }
    if (name.indexOf("--") !== -1) {
      show("bad", "格式不对：不能出现连续连字符。");
      return;
    }
    for (var i = 0; i < BLOCKED.length; i++) {
      if (name.indexOf(BLOCKED[i]) !== -1) {
        show("bad", "「" + full + "」包含保留/品牌词，不可注册。如为正规用途，请邮件 admin@haomingzu.com 说明。");
        return;
      }
    }
    if (RESERVED.indexOf(name) !== -1) {
      show("bad", "「" + full + "」为系统保留名，不对外出租。");
      return;
    }
    show("warn", "正在查询「" + full + "」…");
    button.disabled = true;
    fetch("/api/check?name=" + encodeURIComponent(name) + "&suffix=" + encodeURIComponent(suffix.value.replace(/^\./, "")))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.status === "taken") show("warn", "「" + full + "」已被占用，换个名字试试。");
        else if (j.status === "reserved") show("bad", "「" + full + "」为保留/品牌词，不可注册。如为正规用途，请邮件 admin@haomingzu.com 说明。");
        else if (j.status === "premium") show("warn", "「" + full + "」可以注册！这是 6 位以下短名/精品名，¥99–299/年。点下方「购买短名」付款，付款后到客户后台绑定开通，先到先得。");
        else if (j.status === "available") show("ok", "「" + full + "」可以注册！解析版 ¥9.9/年，NS版 ¥19.9/年。点下方购买付款，付款后到客户后台绑定开通。");
        else show("bad", "查询失败，请稍后重试，或邮件 admin@haomingzu.com。");
      })
      .catch(function () { show("bad", "查询失败，请稍后重试，或邮件 admin@haomingzu.com。"); })
      .finally(function () { button.disabled = false; });
  }

  button.addEventListener("click", query);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") query();
  });
  suffix.addEventListener("change", function () {
    if (input.value.trim()) query();
  });
})();
</script>

<script>
(function () {
  var overlay = document.getElementById("email-modal");
  var planEl = document.getElementById("email-modal-plan");
  var currentPlan = "";
  function open(plan) {
    currentPlan = plan || "";
    planEl.textContent = currentPlan ? "你选的是：" + currentPlan : "";
    overlay.classList.add("open");
  }
  function close() { overlay.classList.remove("open"); }
  var buys = document.querySelectorAll(".buy-btn");
  for (var i = 0; i < buys.length; i++) {
    buys[i].addEventListener("click", function (e) {
      if (window.gtag) gtag("event", "buy_click", {plan: this.getAttribute("data-plan")});
      e.preventDefault();
      open(this.getAttribute("data-plan"));
    });
  }
  document.getElementById("email-modal-close").addEventListener("click", close);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  var actions = overlay.querySelectorAll("[data-addon]");
  for (var j = 0; j < actions.length; j++) {
    actions[j].addEventListener("click", function () {
      if (window.gtag) gtag("event", "buy_click", {plan: currentPlan, addon: this.getAttribute("data-addon")});
      try {
        localStorage.setItem("haomingzu_email_addon", this.getAttribute("data-addon"));
        localStorage.setItem("haomingzu_plan", currentPlan);
      } catch (err) {}
      /* real <a href> handles navigation */
    });
  }
})();
</script>
</body>
</html>`;

const PAGE_CSS = "*{box-sizing:border-box}body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;background:#f6f7fb;color:#1a1d26;line-height:1.7;margin:0}.wrap{max-width:860px;margin:0 auto;padding:0 16px 48px}header{background:linear-gradient(135deg,#1e3a8a,#2563eb);color:#fff;padding:36px 0 30px;text-align:center;margin-bottom:28px}header .brand{font-size:28px;font-weight:700;letter-spacing:1px}header .domain{font-size:14px;opacity:.85;margin-top:2px}nav{margin-top:14px;font-size:14px}nav a{color:#dbeafe;margin:0 6px}h1{font-size:26px;margin:0 0 16px}h2{font-size:19px;margin:26px 0 10px}p,li{font-size:15px;color:#333}.card{background:#fff;border:1px solid #e3e6ef;border-radius:14px;padding:24px 26px}footer{margin-top:36px;font-size:13px;color:#5b6172;text-align:center}a{color:#2563eb;text-decoration:none}a:hover{text-decoration:underline}";
function page(title, body, desc, path){
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} — 好名租 haomingzu.com</title><meta name="description" content="${desc||title}"><link rel="canonical" href="https://haomingzu.com${path||"/"}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="alternate" hreflang="zh-CN" href="https://haomingzu.com${path||"/"}"><link rel="alternate" hreflang="en" href="https://haomingzu.com${({"/subdomain":"/en/subdomain","/ddns":"/en/ddns","/faq":"/en/faq","/nas":"/en/nas","/ns-cloudflare":"/en/ns-cloudflare","/vs":"/en/vs"})[path]||"/en"}"><link rel="alternate" hreflang="es" href="https://haomingzu.com${({"/subdomain":"/es/subdomain","/ddns":"/es/ddns","/faq":"/es/faq","/nas":"/es/nas","/ns-cloudflare":"/es/ns-cloudflare","/vs":"/es/vs"})[path]||"/es"}"><meta name="robots" content="index,follow"><meta property="og:type" content="website"><meta property="og:title" content="${title} — 好名租"><meta property="og:description" content="${desc||title}"><meta property="og:url" content="https://haomingzu.com${path||"/"}"><meta property="og:image" content="https://haomingzu.com/og.svg"><style>${PAGE_CSS}</style><script async src="https://www.googletagmanager.com/gtag/js?id=G-7MS4PGCP2K"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-7MS4PGCP2K")</script></head><body><header><div class="brand">好名租</div><div class="domain">haomingzu.com</div></header><div class="wrap"><div class="card"><h1>${title}</h1><p>更新日期：2027年1月1日</p>${body}<nav><a href="/">首页</a> · <a href="/subdomain">二级域名</a> · <a href="/nas">NAS外网访问</a> · <a href="/ns-cloudflare">NS委托Cloudflare</a> · <a href="/vs">二级vs一级</a> · <a href="/faq">常见问题</a></nav><footer><a href="/">返回首页</a> · 联系：admin@haomingzu.com · © 2026 haomingzu.com</footer></div></body></html>`;
}
const PRIVACY = page("隐私政策", `
<p>好名租（haomingzu.com）重视你的隐私。本政策说明我们收集什么、为什么收集、如何保护。</p>
<h2>我们收集的信息</h2>
<ul>
<li><strong>账号信息：</strong>注册/开通时提供的邮箱地址，用于开通、续费提醒与违规通知。</li>
<li><strong>域名与解析信息：</strong>你租用的二级域名、解析记录、NS 委托信息，用于提供解析服务与合规巡查。</li>
<li><strong>付款信息：</strong>通过爱发电等第三方平台付款时，我们只收到订单号、金额与付款状态，不收集、不保存你的银行卡或支付密码。</li>
<li><strong>日志信息：</strong>访问本站时的 IP、浏览器类型、访问时间等基础日志，用于安全防护与故障排查。</li>
</ul>
<h2>信息用途</h2>
<ul><li>开通、续费、到期提醒与客服支持；</li><li>合规巡查：检测钓鱼、赌博、色情等违规用途，保护域名与用户安全；</li><li>处理投诉、申诉与有关部门的合法要求。</li></ul>
<h2>信息共享</h2>
<p>我们不出售你的个人信息。仅在以下情形共享必要信息：为提供服务必需的服务商（如 Cloudflare 解析、爱发电收款）；法律法规要求或有关部门依法提出要求时；处理违规投诉所必需时。</p>
<h2>Cookie</h2>
<p>本站仅使用维持登录与安全所必需的 Cookie，不用于广告追踪。</p>
<h2>数据保留与删除</h2>
<p>账号与域名信息在服务期间保留；服务终止后按合理期限删除或匿名化。你可邮件 admin@haomingzu.com 申请查询、更正或删除你的个人信息，我们将在 15 个工作日内处理。</p>
<h2>未成年人</h2>
<p>本服务面向成年人。未满 18 周岁请勿注册租用。</p>
<h2>政策变更</h2>
<p>本政策更新后在本页公布，重大变更将通过邮箱通知。</p>`);
const TERMS = page("服务条款", `
<p>租用好名租二级域名即视为同意本条款。</p>
<h2>服务内容</h2>
<p>本站出租 .yunzu.de、.haomingzu.top 下的二级域名，提供解析版（面板管理记录）与 NS版（NS 委托）。二级域名所有权归本站，租用者获得租期内的独占使用权。本服务不提供 ICP 备案，解析须指向中国大陆以外服务器。</p>
<h2>价格与续费</h2>
<p>6位及以上普通名解析版 ¥9.9/年、NS版 ¥19.9/年；6位以下短名精品 ¥99–299/年，以开通时站内价格为准。联系邮箱用于到期/违规通知；过期未续费暂停解析，保留期后释放名字。续费同价（价格调整提前公告）。</p>
<h2>合规使用</h2>
<ul>
<li>禁止赌博及变相博彩（含云购、一元购/一元夺宝、拆卡、抽卡、盲盒抽奖、竞猜、棋牌捕鱼等以小博大玩法）、色情、诈骗、钓鱼仿冒、侵犯知识产权、垃圾信息及其他违法用途；违者先警告限期整改，逾期停解析、封号、不退款，严重违法立即停解析；</li>
<li>禁止中转、转卖第三方 API 额度/Token 及绕过第三方平台规则的服务（如打折Token、API中转批发）；违者先警告限期整改，逾期停解析、封号、不退款；</li>
<li>禁止私开邮箱：所有版本（含 NS 版）不得在所租域名及其子域自行设置 MX 记录或私开邮箱，邮箱只能开通本站同名邮箱加购；巡查发现先警告限期删除，逾期未删或再犯停解析、封号、不退款；</li>
<li>本站实行自动巡查 + 人工审核（保留/品牌词拦截、内容巡查、威胁情报比对）；</li>
<li>疑似违规先警告限期整改；逾期或重复违规封号、删除解析、不退款；</li>
<li>钓鱼诈骗、赌博及变相博彩等严重违法一经确认立即停解析并保留证据配合有关部门；</li>
<li>域名下内容的法律责任由租用者承担。</li>
</ul>
<h2>同名邮箱</h2><p>租户可加购与二级域名同名的邮箱（收件版 ¥9.9/年、收发版 ¥39/年）。禁止垃圾邮件、诈骗、钓鱼；域名违规邮箱一起封停，邮箱违规域名同理，不退款。所有客户（含 NS 版）禁止自行在所租域名及其子域设置 MX 记录私开邮箱，违者按合规使用条款警告、限期删除，逾期或再犯停解析封号。</p><h2>退款</h2>
<p>域名一经开通即占用库存，原则上不退款；因本站原因无法提供服务的，按剩余期限比例退款。违规封号不退款。</p>
<h2>服务可用性</h2>
<p>我们尽力保障解析稳定，但不对第三方 DNS、网络或不可抗力导致的中断承担赔偿责任；计划维护提前公告。</p>
<h2>投诉与申诉</h2>
<p>违规举报或误判申诉：admin@haomingzu.com，24 小时内处理。误判恢复并顺延租期。</p>
<h2>条款变更</h2>
<p>本条款更新后在本页公布，继续使用视为同意。</p>`);


const GUIDE = page("域名导购：海外域名注册怎么选", `
<p>想注册自己的域名（一级域名），想用支付宝付款并解析到海外服务器？海外注册商是常见选择。好名租整理各家价格与优缺点，帮你选对。</p>
<h2>为什么选海外注册商</h2>
<ul><li>不能单独 ICP 备案，须解析到中国大陆以外服务器；</li><li>国际后缀（.com/.de/.top 等）一般无需实名；</li><li>部分支持支付宝/RMB 付款。</li></ul>
<h2>Spaceship</h2>
<p>Namecheap 旗下品牌，ICANN 认证注册商，支持支付宝付款。普通 .top 首年约 US$1.40/续费 US$3.85（价格以官网为准）。注意：热门词可能是 Premium 高价名，结账前逐个核对。</p>
<p><a href="https://www.spaceship.com/" rel="nofollow sponsored">前往 Spaceship 注册域名</a>（官网链接）</p>
<h2>先租后买</h2>
<p>还没想好名字？先在本站租 <a href="/subdomain">二级域名</a> ¥9.9/年起练手，项目跑通再买一级域名，成本最低。</p>
<h2>选后缀建议</h2>
<ul><li>品牌站：.com 最稳；</li><li>便宜练手：.de / .top（先逐个核对续费价）；</li><li>避开首年便宜续费暴涨的后缀（如部分 .xyz/.icu）。</li></ul>`,
"海外域名注册导购：Spaceship 等注册商价格对比，支付宝付款、不能备案须用海外服务器，.de/.top 便宜后缀推荐，先租二级域名后买一级域名。","/guide");
const SUB = page("二级域名出租：¥9.9/年起", `
<p>好名租出租两个后缀的二级域名：<strong>xxx.yunzu.de</strong>、<strong>xxx.haomingzu.top</strong>。</p>
<h2>两种版本</h2>
<ul><li><strong>解析版 ¥9.9/年：</strong>中文面板管理 A/AAAA/CNAME/TXT 记录，适合博客、导航站、个人主页；</li>
<li><strong>NS版 ¥19.9/年：</strong>NS 委托到你自己的 DNS 自主管理（禁止私设MX），适合进阶用户；</li>
<li><strong>短名精品 ¥99–299/年：</strong>6位以下（3–5字符）好记短名；6位及以上普通名解析版 ¥9.9/年、NS版 ¥19.9/年。</li></ul>
<h2>适合谁</h2>
<p>个人博客、作品集、导航页、测试项目、NAS/家庭服务器（需公网IP，IP变化时更新解析）。不用注册商账号、不能备案须用海外服务器、支付宝/微信付款。</p>
<h2>合规要求</h2>
<p>禁止赌博、色情、诈骗、钓鱼等违法用途，本站自动巡查，违规警告后封号，严重违法立即停解析。详见<a href="/terms">服务条款</a>。</p>
<p><a href="/">立即查询名字是否可用</a></p>`,
"二级域名出租 ¥9.9/年起：.yunzu.de/.haomingzu.top 两后缀，解析版中文面板，NS版自主管理，支付宝微信付款，不能备案须用海外服务器。","/subdomain");
const DDNS = page("DDNS 动态域名：家庭宽带/NAS 外网访问", `
<p>家里宽带 IP 经常变，NAS、软路由、监控想从外网访问？用好名租解析版二级域名指向家里公网IP；IP 变了在中文面板更新 A/AAAA 记录即可。</p>
<h2>怎么用</h2>
<ol><li>租一个解析版二级域名（¥9.9/年）；</li><li>确认家里是公网IP（或已做端口转发）；</li><li>在客户后台添加 A（IPv4）或 AAAA（IPv6）记录指向家里IP，NAS访问建议灰云直连（取消橙云勾选）；</li><li>IP变化时回面板改记录值；外网用二级域名+端口访问家里设备。</li></ol><p>说明：本站暂不提供自动DDNS更新地址，不要按自动更新预期购买；需要全自动更新的，可选NS版委托到支持DDNS的DNS服务商（MX除外）。</p>
<h2>注意</h2>
<ul><li>需要公网 IP（或配合端口转发）；大内网 IP 需先向运营商申请公网 IP；</li><li>只用于自己的设备，禁止对外提供违法服务。</li></ul>
<p><a href="/subdomain">查看解析版价格</a></p>`,
"NAS/家庭宽带外网访问域名：二级域名 ¥9.9/年，中文面板管理A/AAAA，公网IP变化时手动更新，暂无自动DDNS更新地址。","/ddns");
const FAQ = page("常见问题", `
<h2>二级域名和一级域名有什么区别？</h2><p>一级域名如 example.com 你完全拥有；二级域名如 xxx.yunzu.de 是租用本站域名下的名字，租期内独占使用，价格便宜得多。</p>
<h2>需要备案吗？</h2><p>不能。本站不提供 ICP 备案，二级域名无法单独备案，解析须指向中国大陆以外服务器，国内服务器会被拦截。</p>
<h2>怎么付款？</h2><p>支付宝、微信（经爱发电）。付款后联系开通。</p>
<h2>解析版和 NS版选哪个？</h2><p>新手选解析版（中文面板）；想自己管 DNS 选 NS版。</p>
<h2>到期怎么办？</h2><p>联系邮箱用于到期/违规通知，请留意到期日，续费同价；过期暂停解析，保留期后释放。</p>
<h2>能做违法内容吗？</h2><p>不能。赌博及变相博彩（含云购、一元购/一元夺宝、拆卡、抽卡、盲盒抽奖、竞猜、棋牌捕鱼等以小博大玩法）、色情、诈骗、钓鱼一律禁止；中转、转卖第三方 API 额度/Token（如打折Token、API中转批发）及绕过第三方平台规则的服务同样禁止。巡查发现先警告限期整改，逾期停解析、封号、不退款，严重违法立即停解析。</p>
<h2>能自己在域名下开邮箱吗？</h2><p>不能。所有版本（含 NS 版）禁止自行设置 MX 记录私开邮箱，巡查发现警告限期删除，逾期或再犯停解析封号。需要邮箱请开通同名邮箱加购。</p>
<h2>名字被占用怎么办？</h2><p>换一个名字或换后缀，两后缀可选。</p>`,
"好名租常见问题：二级域名与一级域名区别、备案、付款方式、解析版与NS版选择、续费、合规要求。","/faq");
const PAGES = {"/guide":GUIDE,"/subdomain":SUB,"/ddns":DDNS,"/faq":FAQ,"/privacy":PRIVACY,"/terms":TERMS};
const SITEMAP = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/","/guide","/subdomain","/ddns","/nas","/ns-cloudflare","/vs","/faq","/privacy","/terms","/email","/en","/en/subdomain","/en/ddns","/en/nas","/en/ns-cloudflare","/en/vs","/en/faq","/es","/es/subdomain","/es/ddns","/es/nas","/es/ns-cloudflare","/es/vs","/es/faq"].map(u=>`<url><loc>https://haomingzu.com${u}</loc><lastmod>2027-01-01</lastmod><changefreq>weekly</changefreq></url>`).join("")}</urlset>`;
const ROBOTS = "User-agent: *\nAllow: /\nDisallow: /panel\nDisallow: /admin-codes\nDisallow: /api/\nDisallow: /claim\nDisallow: /webhook/\nSitemap: https://haomingzu.com/sitemap.xml\n";
const INDEXNOW_KEY = "ae8685b1c29c58fe7437168c416f03cd";
const LLMS = `# 好名租 haomingzu.com

> 二级域名出租。6位及以上普通名：解析版 ¥9.9/年（中文面板 A/AAAA/CNAME/TXT），NS版 ¥19.9/年（NS委托，除MX外自主管理）；6位以下短名精品 ¥99-299/年。付款后联系 admin@haomingzu.com 人工发码。

## 后缀
- xxx.yunzu.de
- xxx.haomingzu.top

## 页面
- [首页](https://haomingzu.com/): 查询名字、价格
- [二级域名](https://haomingzu.com/subdomain): 版本与价格
- [NAS外网访问](https://haomingzu.com/nas): 家庭宽带公网IP绑域名
- [NS委托Cloudflare](https://haomingzu.com/ns-cloudflare)
- [二级vs一级](https://haomingzu.com/vs)
- [常见问题](https://haomingzu.com/faq)

## 说明
支付宝/微信付款（爱发电）。不能 ICP 备案，解析须指向大陆以外服务器，国内服务器会被拦截。暂不提供自动DDNS更新地址。同名邮箱人工开通，付款前先联系确认。禁止赌博及变相博彩、色情、诈骗、钓鱼、中转转卖API额度、私设MX邮箱等违规用途，自动巡查。联系 admin@haomingzu.com
`;


const INTL_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root { --bg:#f6f7fb; --card:#ffffff; --text:#1a1d26; --muted:#5b6172; --accent:#2563eb; --accent-dark:#1d4ed8; --border:#e3e6ef; --ok:#15803d; --warn:#b45309; --bad:#b91c1c; }
  body { font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif; background:var(--bg); color:var(--text); line-height:1.65; }
  a { color:var(--accent); text-decoration:none; } a:hover { text-decoration:underline; }
  .wrap { max-width:960px; margin:0 auto; padding:0 16px; }
  .lang-switch { text-align:right; padding:10px 18px; font-size:14px; }
  header { background:linear-gradient(135deg,#1e3a8a,#2563eb); color:#fff; padding:48px 0 40px; text-align:center; }
  header h1 { font-size:34px; letter-spacing:1px; }
  header .domain { font-size:15px; opacity:.85; margin-top:4px; }
  header p.slogan { margin-top:14px; font-size:16px; opacity:.95; }
  .badge { display:inline-block; margin-top:16px; background:rgba(255,255,255,.16); border:1px solid rgba(255,255,255,.4); border-radius:999px; padding:4px 14px; font-size:13px; }
  header nav { margin-top:18px; font-size:14px; } header nav a { color:#dbeafe; margin:0 8px; }
  section { margin:28px 0; } h2 { font-size:22px; margin-bottom:14px; }
  .card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:22px; }
  .card h1 { font-size:26px; margin-bottom:14px; } .card h2 { font-size:19px; margin:24px 0 10px; }
  .card p, .card li { font-size:15px; color:#333; } .card ul, .card ol { margin:8px 0 8px 20px; }
  .search-row { display:flex; gap:10px; flex-wrap:wrap; }
  .search-row input { flex:1 1 180px; min-width:0; padding:13px 14px; font-size:16px; border:1px solid var(--border); border-radius:10px; outline:none; }
  .search-row input:focus { border-color:var(--accent); }
  .search-row select { padding:13px 10px; font-size:15px; border:1px solid var(--border); border-radius:10px; background:#fff; max-width:100%; }
  .search-row button { padding:13px 26px; font-size:16px; font-weight:600; color:#fff; background:var(--accent); border:0; border-radius:10px; cursor:pointer; }
  .search-row button:hover { background:var(--accent-dark); }
  #result { margin-top:16px; padding:14px 16px; border-radius:10px; font-size:15px; display:none; word-break:break-all; }
  #result.ok { display:block; background:#f0fdf4; border:1px solid #bbf7d0; color:var(--ok); }
  #result.warn { display:block; background:#fffbeb; border:1px solid #fde68a; color:var(--warn); }
  #result.bad { display:block; background:#fef2f2; border:1px solid #fecaca; color:var(--bad); }
  .hint { margin-top:12px; font-size:13px; color:var(--muted); }
  .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr)); gap:16px; }
  .price-card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:22px; }
  .price-card.hot { border-color:var(--accent); box-shadow:0 6px 24px rgba(37,99,235,.12); }
  .price-card h3 { font-size:18px; }
  .price { font-size:30px; font-weight:700; color:var(--accent); margin:10px 0 4px; }
  .price small { font-size:14px; font-weight:400; color:var(--muted); }
  .price-card ul { list-style:none; margin-top:12px; font-size:14px; color:var(--muted); }
  .price-card li { padding:4px 0 4px 20px; position:relative; }
  .price-card li::before { content:"✓"; position:absolute; left:0; color:var(--ok); }
  .tag { display:inline-block; font-size:12px; background:#eff6ff; color:var(--accent); border-radius:999px; padding:2px 10px; margin-left:8px; vertical-align:2px; }
  .paypal-box { margin-top:16px; min-height:45px; }
  .guide-card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:22px; }
  .guide-card h3 { font-size:18px; margin-bottom:8px; }
  .guide-card p { font-size:14px; color:var(--muted); }
  .guide-card .go { display:inline-block; margin-top:14px; padding:9px 20px; background:var(--accent); color:#fff; border-radius:8px; font-size:14px; font-weight:600; }
  .guide-card .go:hover { background:var(--accent-dark); text-decoration:none; }
  .compliance { border:1px solid #fecaca; background:#fff7f7; border-radius:14px; padding:22px; }
  .compliance h2 { color:var(--bad); } .compliance p, .compliance li { font-size:14.5px; }
  .compliance ul { margin:10px 0 10px 20px; } .compliance li { padding:3px 0; }
  .faq details { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:16px 20px; margin-bottom:12px; }
  .faq summary { font-weight:600; cursor:pointer; font-size:15.5px; }
  .faq details p { margin-top:10px; font-size:14.5px; color:var(--muted); }
  footer { margin-top:40px; padding:28px 0 36px; border-top:1px solid var(--border); text-align:center; font-size:13.5px; color:var(--muted); }
  footer p { padding:3px 0; }
  @media (max-width:560px) { header{padding:36px 0 30px} header h1{font-size:27px} .search-row button{flex:1 1 100%} .search-row select{flex:1 1 100%} }
`;
const PAYPAL_SDK = '<script src="https://www.paypal.com/sdk/js?client-id=BAA_bH2hm_Dh7q3VpFglZj9lWsoJJ4lh1nwbtwqrNp5aVZiZedy42_1md3bWn1-YPRPcA6UN-isY7re898&components=hosted-buttons&disable-funding=venmo&currency=USD"></script>';
function paypalBtn(id){ return '<div class="paypal-box" data-paypal-id="'+id+'" id="paypal-container-'+id+'"></div><script>document.getElementById("paypal-container-'+id+'").addEventListener("click",function(){if(window.gtag)gtag("event","buy_click",{paypal_id:"'+id+'"});});paypal.HostedButtons({hostedButtonId:"'+id+'"}).render("#paypal-container-'+id+'")</script>'; }
const T = {
 en: {
  slogan:"A memorable subdomain for less than a cup of coffee a year",
  badge:"2 suffixes · Web panel · Compliance patrol",
  navHome:"Home", navSub:"Subdomains", navDdns:"DDNS", navFaq:"FAQ", panelBtn:"Customer panel",
  afterPayTitle:"After payment — how to activate", afterPayBody:"After paying with PayPal, click <strong>Customer panel</strong> at the top right (haomingzu.com/panel), enter your chosen domain and your access code, then click <strong>Bind &amp; activate</strong>. Once bound, log in with domain + code to set DNS records and renew. No code yet or stuck? Email <a href=\"mailto:admin@haomingzu.com\">admin@haomingzu.com</a> with your PayPal payment proof, chosen name and plan — we will send your code.",
  searchTitle:"Check your name", placeholder:"Enter a name, e.g. myblog2026", suffixLabel:"Choose suffix", searchBtn:"Search",
  searchHint:"Names of 6–32 characters: DNS $2.99/yr, NS $4.99/yr. Under 6 characters (3–5) are short/premium names from $19.99/yr. Letters, numbers and hyphens.",
  pricing:"Pricing", perYear:" / year", recommended:"Recommended",
  dnsName:"DNS plan", dnsPrice:"$2.99",
  dnsFeat:["For regular names of 6+ characters (6–32)","Web panel for A / AAAA / CNAME / TXT records","For home broadband / NAS (update A/AAAA in panel when your public IP changes)","Great for blogs, small sites, test projects","Expiry/violation notices to your contact email, same-price renewal"],
  nsName:"NS plan", nsPrice:"$4.99",
  nsFeat:["For regular names of 6+ characters (6–32)","NS delegation — manage DNS with Cloudflare or any provider","Any record type except MX, no panel limits","For advanced users who want full DNS control","Expiry/violation notices to your contact email, same-price renewal"],
  shortName:"Short / premium names", shortPrice:"from $19.99",
  shortFeat:["Short names under 6 characters (3–5) and memorable words","DNS or NS plan, priced by name","First come, first served; exclusive during your term","Same-price renewal, no surprise hikes"],
  payNote:"Pay with PayPal. After payment, click Customer panel (top right) to bind &amp; activate — see steps below.",
  emailTitle:"Same-name email add-on",
  emailBody:"Rent xxx.yunzu.de and add the matching mailbox xxx@yunzu.de (receive-only forwarding or send &amp; receive). Add-on available — email us at <a href=\"mailto:admin@haomingzu.com\">admin@haomingzu.com</a> for pricing. If the domain breaks the rules, the mailbox is suspended too.",
  guideTitle:"Want your own domain?",
  guide1Title:"Spaceship",
  guide1Body:"A Namecheap-group registrar with frequent .com promos, transparent renewal prices and card / PayPal checkout. A friendly first registrar for your own domain.",
  guide1Btn:"Visit Spaceship", guideHint:"Official site link.",
  guide2Title:"Rent first, buy later",
  guide2Body:"Not sure your project will last? Start on a $2.99/year subdomain, and upgrade to your own domain once traffic and content are stable. Switching DNS takes minutes.",
  guide2Btn:"Learn about domains",
  rulesTitle:"Legal use only",
  rulesIntro:"haomingzu rents subdomains only; no ICP filing is provided, and your server must be outside mainland China. Renting means you agree to:",
  rules:["<strong>Prohibited:</strong> gambling and gambling variants (including cloud-buy / one-yuan prize draws, card-pack breaks, gacha/card draws, blind-box raffles, betting contests, and poker/fishing-style games of chance), porn, fraud, phishing, IP infringement, spam and any other illegal use; violations get a warning and a deadline to fix, overdue means suspension, account ban and no refund, and serious illegal use is suspended immediately.",
         "<strong>No API/token relay or resale:</strong> relaying or reselling third-party API credits/tokens (e.g. discounted-token or API-relay wholesale services) and any service that circumvents third-party platform rules are prohibited; violations get a warning and a deadline to fix, overdue means suspension, account ban and no refund.",
         "<strong>No private mailboxes:</strong> on every plan (including NS), you may not set MX records or run your own mailboxes on the rented name or its subdomains; email is only via our matching-mailbox add-on. Patrol findings get a warning and a deadline to remove them; overdue or repeat violations mean suspension, account ban and no refund.",
         "<strong>Detection:</strong> automated patrol plus manual review — reserved/brand-word blocking, content checks and threat-intel matching.",
         "<strong>Enforcement:</strong> suspected violations get a warning and a deadline to fix; repeat or unfixed violations mean account ban, DNS removal and no refund.",
         "<strong>Serious abuse:</strong> confirmed phishing, fraud, gambling or gambling variants are suspended immediately, evidence preserved for the authorities.",
         "<strong>Liability:</strong> you are legally responsible for the content under your subdomain."],
  rulesContact:"Report abuse or appeal a false positive: <a href=\"mailto:admin@haomingzu.com\">admin@haomingzu.com</a> — handled within 24 hours.",
  faqTitle:"FAQ",
  faqs:[["Subdomain vs domain?","A domain (example.com) is fully yours. A subdomain (xxx.yunzu.de) is rented under our domain for the term — much cheaper, and exclusively yours while rented."],
        ["DNS plan or NS plan?","Just pointing a name at a server, NAS or home device? DNS plan $2.99/year. Want to manage records (except MX) with your own DNS provider? NS plan $4.99/year."],
        ["How do I pay?","PayPal, using the buttons in the pricing cards above. After payment, click Customer panel at the top right, enter domain + access code and Bind &amp; activate. No code? Email admin@haomingzu.com with payment proof."],
        ["What happens at expiry?","Expiry/violation notices go to your contact email; please note your expiry date. Same-price renewal. Unpaid names are suspended, then released back into the pool after a grace period."],
        ["What content is allowed?","Legal content only. No gambling, porn, phishing or fraud — see the rules above."]],
  footerLine:"haomingzu.com · Subdomain rental &amp; domain guide",
  footerContact:"Contact &amp; abuse:",
  footerLegal:"Please use legally; violations are handled per the rules above. © 2026 haomingzu.com",
  ctaTitle:"Start with a subdomain", ctaBody:"DNS plan $2.99/year — web panel, PayPal accepted.",
  msgs:{empty:"Please enter a name first.",
        format:"Invalid format: 3–32 characters (6+ regular price, under 6 premium), lowercase letters, numbers and hyphens, not starting or ending with a hyphen.",
        doubleHyphen:"Invalid format: no consecutive hyphens.",
        blocked:"\"{full}\" contains a reserved/brand word and cannot be registered. For legitimate use, email admin@haomingzu.com.",
        reserved:"\"{full}\" is a system-reserved name and is not for rent.",
        taken:"\"{full}\" is already taken — try another name.",
        short:"\"{full}\" is available! Short/premium name under 6 characters, from $19.99/year. Pay with PayPal below, then bind & activate in the customer panel. First come, first served.",
        ok:"\"{full}\" is available! DNS plan $2.99/year, NS plan $4.99/year. Pay with PayPal below, then bind & activate in the customer panel.",
        checking:"Checking availability…", error:"Check failed — please retry, or email admin@haomingzu.com."}
 },
 es: {
  slogan:"Un subdominio memorable por menos que un café al año",
  badge:"2 sufijos · Panel web · Patrulla de cumplimiento",
  navHome:"Inicio", navSub:"Subdominios", navDdns:"DDNS", navFaq:"FAQ", panelBtn:"Panel del cliente",
  afterPayTitle:"Tras el pago: cómo activar", afterPayBody:"Tras pagar con PayPal, pulsa <strong>Panel del cliente</strong> arriba a la derecha (haomingzu.com/panel), escribe el dominio elegido y tu código de acceso, y pulsa <strong>Vincular y activar</strong>. Una vez vinculado, entra con dominio + código para configurar el DNS y renovar. ¿Sin código o con problemas? Escribe a <a href=\"mailto:admin@haomingzu.com\">admin@haomingzu.com</a> con el comprobante de PayPal, el nombre y el plan: te enviaremos tu código.",
  searchTitle:"Comprueba tu nombre", placeholder:"Escribe un nombre, p. ej. miblog2026", suffixLabel:"Elige sufijo", searchBtn:"Buscar",
  searchHint:"Nombres de 6–32 caracteres: DNS $2.99/año, NS $4.99/año. Menos de 6 caracteres (3–5): nombres cortos/premium desde $19.99/año. Letras, números y guiones.",
  pricing:"Precios", perYear:" / año", recommended:"Recomendado",
  dnsName:"Plan DNS", dnsPrice:"$2.99",
  dnsFeat:["Para nombres normales de 6+ caracteres (6–32)","Panel web para registros A / AAAA / CNAME / TXT","Para banda ancha casera / NAS (actualiza A/AAAA en el panel si cambia tu IP pública)","Ideal para blogs, sitios pequeños y pruebas","Avisos de vencimiento/infracción a tu correo, renovación al mismo precio"],
  nsName:"Plan NS", nsPrice:"$4.99",
  nsFeat:["Para nombres normales de 6+ caracteres (6–32)","Delegación NS: gestiona tu DNS con Cloudflare u otro proveedor","Cualquier tipo de registro excepto MX, sin límites del panel","Para usuarios avanzados que quieren control total","Avisos de vencimiento/infracción a tu correo, renovación al mismo precio"],
  shortName:"Nombres cortos / premium", shortPrice:"desde $19.99",
  shortFeat:["Nombres cortos de menos de 6 caracteres (3–5) y palabras memorables","Plan DNS o NS, precio según el nombre","Por orden de llegada; exclusivo durante tu periodo","Renovación al mismo precio, sin subidas sorpresa"],
  payNote:"Paga con PayPal. Tras el pago, pulsa Panel del cliente (arriba a la derecha) para vincular y activar: mira los pasos abajo.",
  emailTitle:"Correo con el mismo nombre",
  emailBody:"Alquila xxx.yunzu.de y añade el buzón coincidente xxx@yunzu.de (solo recepción con reenvío, o envío y recepción). Complemento disponible: escríbenos a <a href=\"mailto:admin@haomingzu.com\">admin@haomingzu.com</a> para precios. Si el dominio incumple las normas, el buzón también se suspende.",
  guideTitle:"¿Quieres tu propio dominio?",
  guide1Title:"Spaceship",
  guide1Body:"Registrador del grupo Namecheap con promociones frecuentes en .com, precios de renovación transparentes y pago con tarjeta o PayPal. Ideal para tu primer dominio propio.",
  guide1Btn:"Visitar Spaceship", guideHint:"Enlace oficial.",
  guide2Title:"Primero alquila, luego compra",
  guide2Body:"¿No sabes si tu proyecto durará? Empieza con un subdominio de $2.99/año y pasa a tu propio dominio cuando el tráfico y el contenido sean estables. Cambiar el DNS lleva minutos.",
  guide2Btn:"Saber más de dominios",
  rulesTitle:"Solo uso legal",
  rulesIntro:"haomingzu solo alquila subdominios; no ofrece registro ICP y tu servidor debe estar fuera de China continental. Al alquilar aceptas:",
  rules:["<strong>Prohibido:</strong> juego y variantes de apuestas (incluidas compras en la nube / sorteos de un yuan, apertura de sobres de cartas, gacha/sorteos de cartas, rifas de cajas ciegas, concursos de apuestas y juegos de póker/pesca de azar), pornografía, fraude, phishing, infracción de propiedad intelectual, spam y cualquier otro uso ilegal; aviso con plazo para corregirlo y, si vence, suspensión, cierre de cuenta y sin reembolso; el uso ilegal grave se suspende de inmediato.",
         "<strong>Sin reventa ni intermediación de API/tokens:</strong> está prohibido intermediar o revender créditos/tokens de API de terceros (p. ej. tokens con descuento o venta mayorista de intermediación de API) y cualquier servicio que eluda las normas de plataformas de terceros; aviso con plazo para corregirlo y, si vence, suspensión, cierre de cuenta y sin reembolso.",
         "<strong>Sin buzones privados:</strong> en todos los planes (incluido NS) no puedes crear registros MX ni buzones propios en el nombre alquilado o sus subdominios; el correo solo se ofrece con nuestro complemento de buzón coincidente. Si la patrulla lo detecta, aviso con plazo para eliminarlo; si no se elimina o se repite, suspensión, cierre de cuenta y sin reembolso.",
         "<strong>Detección:</strong> patrulla automática más revisión manual: bloqueo de palabras reservadas/de marca, revisión de contenido e inteligencia de amenazas.",
         "<strong>Sanciones:</strong> ante una sospecha, aviso con plazo para corregir; si se repite o no se corrige, cierre de cuenta, retirada del DNS y sin reembolso.",
         "<strong>Abuso grave:</strong> phishing, fraude, juego o variantes de apuestas confirmados se suspenden de inmediato y se conserva la evidencia para las autoridades.",
         "<strong>Responsabilidad:</strong> eres legalmente responsable del contenido bajo tu subdominio."],
  rulesContact:"Denuncia abusos o apela un falso positivo: <a href=\"mailto:admin@haomingzu.com\">admin@haomingzu.com</a> — respuesta en 24 horas.",
  faqTitle:"Preguntas frecuentes",
  faqs:[["¿Subdominio o dominio?","Un dominio (ejemplo.com) es totalmente tuyo. Un subdominio (xxx.yunzu.de) se alquila bajo nuestro dominio durante el periodo: mucho más barato y exclusivo mientras lo alquilas."],
        ["¿Plan DNS o plan NS?","¿Solo apuntar un nombre a un servidor, NAS o equipo casero? Plan DNS $2.99/año. ¿Gestionar los registros (excepto MX) con tu propio DNS? Plan NS $4.99/año."],
        ["¿Cómo pago?","Con PayPal, usando los botones de precios. Tras el pago, pulsa Panel del cliente arriba a la derecha, escribe dominio + código y Vincular y activar. ¿Sin código? Escribe a admin@haomingzu.com con el comprobante."],
        ["¿Qué pasa al vencer?","Los avisos van a tu correo de contacto; ten presente la fecha de vencimiento. Renovación al mismo precio. Los nombres sin pagar se suspenden y luego vuelven al fondo tras un periodo de gracia."],
        ["¿Qué contenido está permitido?","Solo contenido legal. Prohibido juego, pornografía, phishing y fraude: mira las normas de arriba."]],
  footerLine:"haomingzu.com · Alquiler de subdominios y guía de dominios",
  footerContact:"Contacto y abusos:",
  footerLegal:"Úsalo legalmente; las infracciones se tratan según las normas anteriores. © 2026 haomingzu.com",
  ctaTitle:"Empieza con un subdominio", ctaBody:"Plan DNS $2.99/año: panel web, pago con PayPal.",
  msgs:{empty:"Escribe primero un nombre.",
        format:"Formato no válido: 3–32 caracteres (6+ precio normal, menos de 6 premium), minúsculas, números y guiones, sin empezar ni terminar en guion.",
        doubleHyphen:"Formato no válido: sin guiones consecutivos.",
        blocked:"\"{full}\" contiene una palabra reservada o de marca y no se puede registrar. Para uso legítimo, escribe a admin@haomingzu.com.",
        reserved:"\"{full}\" es un nombre reservado del sistema y no se alquila.",
        taken:"\"{full}\" ya está ocupado, prueba otro nombre.",
        short:"¡\"{full}\" está disponible! Nombre corto/premium de menos de 6 caracteres, desde $19.99/año. Paga con PayPal abajo y actívalo en el panel del cliente. Por orden de llegada.",
        ok:"¡\"{full}\" está disponible! Plan DNS $2.99/año, plan NS $4.99/año. Paga con PayPal abajo y actívalo en el panel del cliente.",
        checking:"Comprobando disponibilidad…", error:"La comprobación falló: inténtalo de nuevo o escribe a admin@haomingzu.com."}
 }
};
function searchScript(lang){
  return '<script>(function(){'
  + 'var M=' + JSON.stringify(T[lang].msgs) + ';'
  + 'var RESERVED=["www","admin","api","mail","ftp","ns","ns1","ns2","dns","cdn","blog","shop","store","support","help","test","demo","root","system","haomingzu","haoming","abuse","postmaster","webmaster"];'
  + 'var BLOCKED=["alipay","wechat","weixin","bank","gov","taobao","tmall","jd","qq","baidu","tencent","alibaba","apple","google","microsoft","paypal","visa","mastercard","police","gongan","casino","bet","gambling","porn","sex","xxx","phishing","login-verify","zhifubao","yinhang","duchang","bocai","seqing","zhapian"];'
  + 'var input=document.getElementById("name"),suffix=document.getElementById("suffix"),result=document.getElementById("result"),button=document.getElementById("query");'
  + 'function show(k,t){result.className=k;result.textContent=t;}'
  + 'function fill(t,full){return t.split("{full}").join(full);}'
  + 'function query(){if(window.gtag)gtag("event","check_name",{suffix:suffix.value});var name=input.value.trim().toLowerCase();var full=name+suffix.value;'
  + 'if(!name){show("bad",M.empty);return;}'
  + 'if(!/^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(name)){show("bad",M.format);return;}'
  + 'if(name.indexOf("--")!==-1){show("bad",M.doubleHyphen);return;}'
  + 'for(var i=0;i<BLOCKED.length;i++){if(name.indexOf(BLOCKED[i])!==-1){show("bad",fill(M.blocked,full));return;}}'
  + 'if(RESERVED.indexOf(name)!==-1){show("bad",fill(M.reserved,full));return;}'
  + 'show("warn",M.checking);button.disabled=true;'
  + 'fetch("/api/check?name="+encodeURIComponent(name)+"&suffix="+encodeURIComponent(suffix.value.replace(/^\./,"")))'
  + '.then(function(r){return r.json();})'
  + '.then(function(j){'
  + 'if(j.status==="taken")show("warn",fill(M.taken,full));'
  + 'else if(j.status==="reserved")show("bad",fill(M.reserved,full));'
  + 'else if(j.status==="premium")show("warn",fill(M.short,full));'
  + 'else if(j.status==="available")show("ok",fill(M.ok,full));'
  + 'else show("bad",M.error);})'
  + '.catch(function(){show("bad",M.error);})'
  + '.finally(function(){button.disabled=false;});}'
  + 'button.addEventListener("click",query);'
  + 'input.addEventListener("keydown",function(e){if(e.key==="Enter")query();});'
  + 'suffix.addEventListener("change",function(){if(input.value.trim())query();});'
  + '})();</script>';
}
function priceCard(name, price, perYear, feats, btnId, hot, tag){
  return '<div class="price-card'+(hot?' hot':'')+'"><h3>'+name+(tag?'<span class="tag">'+tag+'</span>':'')+'</h3>'
    + '<div class="price">'+price+'<small>'+perYear+'</small></div><ul>'
    + feats.map(function(f){return '<li>'+f+'</li>';}).join('')
    + '</ul>'+paypalBtn(btnId)+'</div>';
}
function homeBody(lang){
  const t = T[lang];
  return PAYPAL_SDK
  + '<section><h2>'+t.searchTitle+'</h2><div class="card"><div class="search-row">'
  + '<input id="name" type="text" placeholder="'+t.placeholder+'" maxlength="32" autocomplete="off" autocapitalize="none" spellcheck="false">'
  + '<select id="suffix" aria-label="'+t.suffixLabel+'"><option value=".yunzu.de">.yunzu.de</option><option value=".haomingzu.top">.haomingzu.top</option></select>'
  + '<button id="query" type="button">'+t.searchBtn+'</button></div>'
  + '<div id="result" role="status"></div><p class="hint">'+t.searchHint+'</p></div></section>'
  + '<section><h2>'+t.pricing+'</h2><div class="grid">'
  + priceCard(t.dnsName, t.dnsPrice, t.perYear, t.dnsFeat, "XBH87E4DS4MY6", false, "")
  + priceCard(t.nsName, t.nsPrice, t.perYear, t.nsFeat, "ZWVM7U2P995MW", true, t.recommended)
  + priceCard(t.shortName, t.shortPrice, t.perYear, t.shortFeat, "44Z3J2TJRW3BY", false, "")
  + '</div><p class="hint">'+t.payNote+'</p></section>'
  + '<section><div class="card" style="border-color:#2563eb;background:#eff6ff"><h2>'+t.afterPayTitle+'</h2><p>'+t.afterPayBody+'</p></div></section>'
  + '<section><h2>'+t.emailTitle+'</h2><div class="card"><p>'+t.emailBody+'</p></div></section>'
  + '<section><h2>'+t.guideTitle+'</h2><div class="grid">'
  + '<div class="guide-card"><h3>'+t.guide1Title+'</h3><p>'+t.guide1Body+'</p><a class="go" href="https://www.spaceship.com/" target="_blank" rel="noopener">'+t.guide1Btn+'</a><p class="hint">'+t.guideHint+'</p></div>'
  + '<div class="guide-card"><h3>'+t.guide2Title+'</h3><p>'+t.guide2Body+'</p><a class="go" href="https://www.spaceship.com/" target="_blank" rel="noopener">'+t.guide2Btn+'</a><p class="hint">'+t.guideHint+'</p></div>'
  + '</div></section>'
  + '<section class="compliance"><h2>'+t.rulesTitle+'</h2><p>'+t.rulesIntro+'</p><ul>'
  + t.rules.map(function(r){return '<li>'+r+'</li>';}).join('')
  + '</ul><p>'+t.rulesContact+'</p></section>'
  + '<section class="faq"><h2>'+t.faqTitle+'</h2>'
  + t.faqs.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';}).join('')
  + '</section>'
  + searchScript(lang);
}
function pageLang(lang,title,body,desc,path,isHome){
 const t = T[lang];
 const base = lang==="en" ? "/en" : "/es";
 const nav = '<nav><a href="'+base+'">'+t.navHome+'</a><a href="'+base+'/subdomain">'+t.navSub+'</a><a href="'+base+'/ddns">'+t.navDdns+'</a><a href="'+base+'/faq">'+t.navFaq+'</a></nav>';
 const switcher = '<div class="lang-switch"><a href="/">中文</a> · '
   + (lang==="en" ? '<strong>English</strong> · <a href="/es">Español</a>' : '<a href="/en">English</a> · <strong>Español</strong>')
   + ' · <a href="https://haomingzu.com/panel" style="display:inline-block;background:#2563eb;color:#fff;padding:6px 14px;border-radius:8px;text-decoration:none;font-weight:600">'+t.panelBtn+'</a></div>';
 const header = '<header><div class="wrap"><h1>haomingzu</h1><div class="domain">haomingzu.com</div>'
   + '<p class="slogan">'+t.slogan+'</p><span class="badge">'+t.badge+'</span>'+nav+'</div></header>';
 const footer = '<footer><div class="wrap"><p>'+t.footerLine+'</p>'
   + '<p>'+t.footerContact+' <a href="mailto:admin@haomingzu.com">admin@haomingzu.com</a></p>'
   + '<p><a href="'+base+'">'+t.navHome+'</a> · <a href="'+base+'/subdomain">'+t.navSub+'</a> · <a href="'+base+'/ddns">'+t.navDdns+'</a> · <a href="'+base+'/faq">'+t.navFaq+'</a> · <a href="/">中文</a> · <a href="'+(lang==="en"?"/es":"/en")+'">'+(lang==="en"?"Español":"English")+'</a></p>'
   + '<p>'+t.footerLegal+'</p></div></footer>';
 const main = isHome
   ? '<main class="wrap">'+body+'</main>'
   : '<main class="wrap"><section><div class="card"><h1>'+title+'</h1>'+body+'</div></section>'
     + '<section><div class="grid"><div class="price-card hot"><h3>'+t.ctaTitle+'</h3><div class="price">'+t.dnsPrice+'<small>'+t.perYear+'</small></div><p class="hint">'+t.ctaBody+'</p>'
     + PAYPAL_SDK + paypalBtn("XBH87E4DS4MY6") + '</div></div></section></main>';
 return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="https://haomingzu.com${path}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="alternate" hreflang="zh-CN" href="https://haomingzu.com${path.replace(/^\/(en|es)/,"")||"/"}"><link rel="alternate" hreflang="en" href="https://haomingzu.com/en${path.replace(/^\/(en|es)/,"")}"><link rel="alternate" hreflang="es" href="https://haomingzu.com/es${path.replace(/^\/(en|es)/,"")}"><link rel="alternate" hreflang="x-default" href="https://haomingzu.com${path.replace(/^\/(en|es)/,"")||"/"}"><meta name="robots" content="index,follow"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="https://haomingzu.com${path}"><meta property="og:image" content="https://haomingzu.com/og.svg"><style>${INTL_CSS}</style><script async src="https://www.googletagmanager.com/gtag/js?id=G-7MS4PGCP2K"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-7MS4PGCP2K")</script></head><body>${switcher}${header}${main}${footer}</body></html>`;
}
const EN_HOME = pageLang("en","Cheap Subdomain Rental — from $2.99/year | haomingzu",
homeBody("en"),
"Cheap subdomain rental from $2.99/year: xxx.yunzu.de, xxx.haomingzu.top. DNS panel or NS delegation. PayPal accepted; no ICP filing possible, server must be outside mainland China.","/en",true);
const EN_SUB = pageLang("en","Subdomain Plans: DNS $2.99/yr, NS $4.99/yr | haomingzu",
`<p>Two suffixes: <strong>.yunzu.de</strong>, <strong>.haomingzu.top</strong>.</p>
<h2>DNS plan — $2.99/year</h2><p>Manage A/AAAA/CNAME/TXT in our panel. Best for blogs and home servers.</p>
<h2>NS plan — $4.99/year</h2><p>NS delegation to your own DNS provider (no private MX) for advanced users.</p>
<h2>Short names — from $19.99/year</h2><p>Memorable names under 6 characters (3–5). Regular names of 6+ characters: DNS $2.99/yr, NS $4.99/yr.</p>
<p>PayPal accepted. After payment, click <strong>Customer panel</strong> (top right) to bind &amp; activate with domain + access code. No code? Email admin@haomingzu.com with payment proof, chosen name and plan.</p>`,
"Subdomain rental plans compared: DNS plan $2.99/year with web panel, NS delegation $4.99/year, short names from $19.99. PayPal accepted.","/en/subdomain");
const EN_DDNS = pageLang("en","DDNS Dynamic DNS for Home Server & NAS | haomingzu",
`<p>Home IP keeps changing? Point a haomingzu subdomain at your home public IP so your NAS, router or home server is reachable by name; update the A/AAAA record in the panel when the IP changes.</p>
<h2>How it works</h2><ol><li>Rent a DNS-plan subdomain ($2.99/year)</li><li>Make sure you have a public IP (or port forwarding)</li><li>Add an A (IPv4) or AAAA (IPv6) record in the panel pointing to your home IP; use DNS-only (grey cloud) for NAS access</li><li>When the IP changes, update the record; reach devices by name plus port</li></ol><p>Note: we do not yet provide an automatic DDNS update URL. For fully automatic updates, choose the NS plan and delegate to a DNS provider with DDNS support (except MX).</p>
<p>Requires a public IP (or port forwarding). Personal use only.</p>`,
"NAS/home-server domain $2.99/year: manage A/AAAA in the panel and update manually when your public IP changes; no automatic DDNS update URL yet.","/en/ddns");
const EN_FAQ = pageLang("en","FAQ — Subdomain Rental | haomingzu",
`<h2>Subdomain vs domain?</h2><p>A domain (example.com) is fully yours. A subdomain (xxx.yunzu.de) is rented under our domain for the term — much cheaper.</p>
<h2>How do I pay?</h2><p>PayPal. After payment, click Customer panel (top right), enter domain + access code, Bind &amp; activate. No code? Email admin@haomingzu.com with payment proof.</p>
<h2>DNS or NS plan?</h2><p>Beginners: DNS plan. Own DNS provider: NS plan.</p>
<h2>Renewal?</h2><p>Expiry/violation notices go to your contact email; please note your expiry date. Same-price renewal.</p>
<h2>Allowed content?</h2><p>Legal content only. No gambling, porn, phishing, fraud. Patrol + warnings, then suspension.</p>`,
"Subdomain rental FAQ: payment by PayPal, DNS vs NS plan, renewal, allowed content, subdomain vs domain.","/en/faq");
const ES_HOME = pageLang("es","Alquiler de subdominios barato — desde $2.99/año | haomingzu",
homeBody("es"),
"Alquiler de subdominios desde $2.99/año: xxx.yunzu.de, xxx.haomingzu.top. Panel DNS o delegación NS. Pago con PayPal.","/es",true);
const ES_SUB = pageLang("es","Planes de subdominio: DNS $2.99/año, NS $4.99/año | haomingzu",
`<p>Dos sufijos: <strong>.yunzu.de</strong>, <strong>.haomingzu.top</strong>.</p>
<h2>Plan DNS — $2.99/año</h2><p>Gestiona A/AAAA/CNAME/TXT en nuestro panel.</p>
<h2>Plan NS — $4.99/año</h2><p>Delegación NS a tu proveedor DNS. Control total.</p>
<h2>Nombres cortos — desde $19.99/año</h2><p>Nombres memorables de menos de 6 caracteres (3–5). Nombres normales de 6+ caracteres: DNS $2.99/año, NS $4.99/año.</p>
<p>Pago con PayPal. Tras el pago, pulsa <strong>Panel del cliente</strong> (arriba a la derecha) para vincular y activar con dominio + código. ¿Sin código? Escribe a admin@haomingzu.com con el comprobante, el nombre y el plan.</p>`,
"Planes de alquiler de subdominios: DNS $2.99/año con panel web, delegación NS $4.99/año, nombres cortos desde $19.99. PayPal.","/es/subdomain");
const ES_DDNS = pageLang("es","DDNS DNS dinámico para servidor casero y NAS | haomingzu",
`<p>¿Tu IP de casa cambia siempre? Apunta un subdominio haomingzu a tu IP pública para llegar a tu NAS o servidor casero por nombre; actualiza el registro A/AAAA en el panel cuando cambie la IP.</p>
<h2>Cómo funciona</h2><ol><li>Alquila un subdominio plan DNS ($2.99/año)</li><li>Comprueba que tienes IP pública (o redirección de puertos)</li><li>Añade un registro A (IPv4) o AAAA (IPv6) en el panel hacia tu IP; usa solo DNS (nube gris) para el NAS</li><li>Cuando cambie la IP, actualiza el registro y accede por nombre y puerto</li></ol><p>Nota: aún no ofrecemos URL automática de DDNS. Para actualización automática, elige el plan NS y delega en un proveedor DNS con DDNS (excepto MX).</p>
<p>Requiere IP pública (o redirección de puertos). Solo uso personal.</p>`,
"Dominio para NAS/servidor casero $2.99/año: gestiona A/AAAA en el panel y actualiza manualmente si cambia tu IP pública; aún sin URL automática de DDNS.","/es/ddns");
const ES_FAQ = pageLang("es","Preguntas frecuentes — Alquiler de subdominios | haomingzu",
`<h2>¿Subdominio o dominio?</h2><p>Un dominio (ejemplo.com) es totalmente tuyo. Un subdominio (xxx.yunzu.de) se alquila bajo nuestro dominio — mucho más barato.</p>
<h2>¿Cómo pago?</h2><p>PayPal. Tras el pago, pulsa Panel del cliente (arriba a la derecha), escribe dominio + código y Vincular y activar. ¿Sin código? Escribe a admin@haomingzu.com con el comprobante.</p>
<h2>¿Plan DNS o NS?</h2><p>Principiantes: plan DNS. Con tu propio DNS: plan NS.</p>
<h2>¿Renovación?</h2><p>Los avisos van a tu correo de contacto; ten presente la fecha de vencimiento. Renovación al mismo precio.</p>
<h2>¿Contenido permitido?</h2><p>Solo contenido legal. Prohibido juego, pornografía, phishing y fraude.</p>`,
"FAQ alquiler de subdominios: pago PayPal, plan DNS vs NS, renovación, contenido permitido.","/es/faq");
Object.assign(PAGES,{"/en":EN_HOME,"/en/subdomain":EN_SUB,"/en/ddns":EN_DDNS,"/en/faq":EN_FAQ,"/es":ES_HOME,"/es/subdomain":ES_SUB,"/es/ddns":ES_DDNS,"/es/faq":ES_FAQ});


const NAS = page("NAS外网访问域名：家庭宽带公网IP怎么绑域名", `
<p>家里有 NAS、软路由、家庭服务器，想在外网用好记的域名访问，又不想买一级域名？租一个解析版二级域名（¥9.9/年），把 A/AAAA 记录指向家里公网IP即可。</p>
<h2>先确认三件事</h2>
<ul><li><strong>公网IP：</strong>路由器WAN口IP与百度查到的IP一致，通常是公网；大内网（CGNAT）需向运营商申请公网IP，或改用隧道方案。</li>
<li><strong>端口转发：</strong>在路由器把 NAS 服务端口转发到内网设备，域名只负责找到你家IP，不负责打通端口。</li>
<li><strong>灰云直连：</strong>面板添加 A/AAAA 时取消「橙云代理」勾选，直连家里IP，NAS端口才能通。</li></ul>
<h2>绑定步骤</h2>
<ol><li>在<a href="/">首页</a>查一个可租名字，付款后联系 admin@haomingzu.com 人工发码；</li>
<li>到客户后台绑定开通，添加 A 记录（IPv4）或 AAAA 记录（IPv6）指向家里公网IP，取消橙云；</li>
<li>外网用 <strong>你的名字.yunzu.de:端口</strong> 访问；IP变化时回面板改记录值。</li></ol>
<h2>IP经常变怎么办</h2>
<p>本站暂不提供自动DDNS更新地址。IP变化不频繁的，手动改记录即可；需要全自动更新的，选 NS版（¥19.9/年）把 NS 委托到支持DDNS的DNS服务商（禁止私设MX）。不要按自动DDNS预期购买解析版。</p>
<p><a href="/subdomain">看解析版与NS版价格</a> · <a href="/ddns">DDNS说明</a></p>`,
"NAS外网访问域名教程：二级域名¥9.9/年绑家庭宽带公网IP，A/AAAA灰云直连，端口转发，IP变化手动更新，暂无自动DDNS。","/nas");
const NSCF = page("NS委托Cloudflare教程：二级域名自己管DNS", `
<p>想用 Cloudflare 管理二级域名的全部记录（除MX外），选 NS版（¥19.9/年）：我们把 xxx.yunzu.de 的 NS 委托到你的 DNS 服务商。</p>
<h2>步骤</h2>
<ol><li>租 NS版并绑定开通（付款后联系 admin@haomingzu.com 人工发码）；</li>
<li>在 Cloudflare 添加站点时填你的完整二级域名，按提示拿到两条 NS 地址；</li>
<li>回好名租客户后台添加 NS 记录，主机记录填 @，记录值填 Cloudflare 给的 NS 地址（两条各加一条）；</li>
<li>等待生效后，在 Cloudflare 里管理 A/AAAA/CNAME/TXT 等记录。</li></ol>
<h2>注意</h2>
<ul><li><strong>禁止私设MX：</strong>所有版本（含NS版）不得自行设置MX记录或私开邮箱，巡查发现警告限期删除，逾期或再犯停解析封号不退款；邮箱请开通同名邮箱加购。</li>
<li>委托后本站面板的其他记录不再生效，证书TXT验证请到 Cloudflare 添加。</li>
<li>不能备案，解析须指向中国大陆以外服务器，国内服务器会被拦截。</li></ul>
<p><a href="/subdomain">看NS版价格</a> · <a href="/">查名字</a></p>`,
"NS委托Cloudflare教程：NS版二级域名¥19.9/年，自己管理DNS记录（MX除外），步骤与禁止私设MX说明。","/ns-cloudflare");
const VS = page("二级域名和一级域名区别：租还是买", `
<p>一级域名如 example.com 在注册商购买、你完全拥有；二级域名如 xxx.yunzu.de 是租用本站域名下的名字，租期内独占使用。</p>
<h2>对比</h2>
<ul><li><strong>价格：</strong>二级域名解析版 ¥9.9/年、NS版 ¥19.9/年；一级域名按后缀和名字定价，续费另算，热门词可能是Premium高价。</li>
<li><strong>所有权：</strong>一级域名归你，可转注册商；二级域名所有权归本站，你获得租期独占使用权，到期不续会释放。</li>
<li><strong>备案：</strong>二级域名不能单独ICP备案，须用海外服务器，国内服务器会被拦截；一级域名备案也要看主体与接入商，不是买了就能用国内服务器。</li>
<li><strong>适合：</strong>先验证项目、博客、NAS、测试站选二级；品牌长期经营、要邮箱和资产沉淀选一级。</li></ul>
<h2>先租后买</h2>
<p>项目没跑通前先租二级域名练手，稳定后再买一级域名并切换解析，成本最低。买一级域名前逐个核对首年价、续费价和Premium标记。</p>
<p><a href="/">查二级域名</a> · <a href="/guide">一级域名导购</a></p>`,
"二级域名和一级域名区别：价格、所有权、备案与适用场景对比，二级域名¥9.9/年起先租后买。","/vs");
Object.assign(PAGES,{"/nas":NAS,"/ns-cloudflare":NSCF,"/vs":VS});
const EN_NAS = pageLang("en","NAS Remote Access Domain: Point a Subdomain at Your Home IP | haomingzu",
`<p>Have a NAS, router or home server and want a memorable name for remote access without buying a full domain? Rent a DNS-plan subdomain ($2.99/year) and point its A/AAAA record at your home public IP.</p>
<h2>Check first</h2><ul><li><strong>Public IP:</strong> your router WAN IP should match your public IP; behind CGNAT, ask your ISP for a public IP or use a tunnel.</li><li><strong>Port forwarding:</strong> forward the NAS service port on your router; the domain only finds your IP.</li><li><strong>DNS-only:</strong> untick the orange-cloud proxy when adding A/AAAA so NAS ports connect directly.</li></ul>
<h2>Steps</h2><ol><li>Check a name on the <a href="/en">home page</a>, pay, then email admin@haomingzu.com for your code;</li><li>Bind in the customer panel and add A (IPv4) or AAAA (IPv6) to your home IP, proxy off;</li><li>Reach it at <strong>yourname.yunzu.de:port</strong>; update the record when your IP changes.</li></ol>
<p>We do not yet provide an automatic DDNS update URL. For fully automatic updates, choose the NS plan ($4.99/year) and delegate to a DNS provider with DDNS support (no private MX).</p>`,
"NAS remote-access domain tutorial: subdomain $2.99/year pointing A/AAAA at your home public IP, DNS-only, port forwarding, manual IP updates.","/en/nas");
const EN_NSCF = pageLang("en","Delegate NS to Cloudflare: Manage Your Subdomain DNS | haomingzu",
`<p>Want to manage your subdomain records (except MX) in Cloudflare? Choose the NS plan ($4.99/year): we delegate xxx.yunzu.de to your DNS provider.</p>
<h2>Steps</h2><ol><li>Rent the NS plan and bind it (email admin@haomingzu.com after payment for your code);</li><li>Add your full subdomain as a site in Cloudflare and copy the two NS hostnames it gives you;</li><li>In the haomingzu panel add NS records at host @ with those hostnames, one record each;</li><li>After propagation, manage A/AAAA/CNAME/TXT in Cloudflare.</li></ol>
<h2>Rules</h2><ul><li><strong>No private MX:</strong> every plan including NS forbids your own MX records/mailboxes; patrol findings get a warning and deadline, overdue or repeat means suspension and ban without refund. Use our matching-mailbox add-on for email.</li><li>After delegation, other panel records stop applying; add certificate TXT records in Cloudflare.</li><li>No ICP filing is possible; your server must be outside mainland China.</li></ul>`,
"NS delegation to Cloudflare tutorial: NS-plan subdomain $4.99/year, manage your own DNS records except MX, steps and rules.","/en/ns-cloudflare");
const EN_VS = pageLang("en","Subdomain vs Domain: Rent or Buy? | haomingzu",
`<p>A domain (example.com) is bought from a registrar and fully yours. A subdomain (xxx.yunzu.de) is rented under our domain, exclusively yours during the term.</p>
<h2>Compared</h2><ul><li><strong>Price:</strong> subdomain DNS $2.99/year, NS $4.99/year; a domain depends on suffix and name, renewals extra, premium names cost more.</li><li><strong>Ownership:</strong> a domain is your asset and can move registrars; a subdomain is ours, rented exclusively, released if not renewed.</li><li><strong>Filing:</strong> a subdomain cannot get ICP filing; use a server outside mainland China.</li><li><strong>Fit:</strong> validate a project, blog, NAS or test site on a subdomain; build a long-term brand on your own domain.</li></ul>
<p>Rent first, buy later: prove the project on a subdomain, then switch DNS to your own domain. Before buying, check first-year price, renewal price and premium marks name by name.</p>`,
"Subdomain vs domain compared: price, ownership, filing and fit. Subdomains from $2.99/year, rent first and buy later.","/en/vs");
const ES_NAS = pageLang("es","Dominio para NAS: apunta un subdominio a tu IP de casa | haomingzu",
`<p>¿Tienes un NAS, router o servidor casero y quieres un nombre fácil para acceder desde fuera sin comprar un dominio completo? Alquila un subdominio plan DNS ($2.99/año) y apunta su registro A/AAAA a tu IP pública.</p>
<h2>Comprueba antes</h2><ul><li><strong>IP pública:</strong> la IP WAN del router debe coincidir con tu IP pública; tras CGNAT, pide IP pública a tu proveedor o usa un túnel.</li><li><strong>Redirección de puertos:</strong> redirige el puerto del NAS en el router; el dominio solo encuentra tu IP.</li><li><strong>Solo DNS:</strong> desactiva la nube naranja al añadir A/AAAA para conectar directo al NAS.</li></ul>
<h2>Pasos</h2><ol><li>Comprueba un nombre en la <a href="/es">página principal</a>, paga y escribe a admin@haomingzu.com para tu código;</li><li>Vincula en el panel y añade A (IPv4) o AAAA (IPv6) a tu IP, sin proxy;</li><li>Accede en <strong>tunombre.yunzu.de:puerto</strong>; actualiza el registro si cambia tu IP.</li></ol>
<p>Aún no ofrecemos URL automática de DDNS. Para actualización automática, elige el plan NS ($4.99/año) y delega en un proveedor DNS con DDNS (sin MX privado).</p>`,
"Tutorial de dominio para NAS: subdominio $2.99/año con A/AAAA a tu IP pública, solo DNS, puertos y actualización manual.","/es/nas");
const ES_NSCF = pageLang("es","Delegar NS a Cloudflare: gestiona tu DNS | haomingzu",
`<p>¿Quieres gestionar los registros de tu subdominio (excepto MX) en Cloudflare? Elige el plan NS ($4.99/año): delegamos xxx.yunzu.de a tu proveedor DNS.</p>
<h2>Pasos</h2><ol><li>Alquila el plan NS y vincúlalo (tras pagar, escribe a admin@haomingzu.com para tu código);</li><li>Añade tu subdominio completo como sitio en Cloudflare y copia los dos servidores NS;</li><li>En el panel de haomingzu añade registros NS en el host @ con esos nombres, uno por registro;</li><li>Tras la propagación, gestiona A/AAAA/CNAME/TXT en Cloudflare.</li></ol>
<h2>Normas</h2><ul><li><strong>Sin MX privado:</strong> todos los planes, incluido NS, prohíben registros MX o buzones propios; aviso con plazo y, si no se corrige o se repite, suspensión y cierre sin reembolso. Para correo usa nuestro complemento de buzón coincidente.</li><li>Tras delegar, los demás registros del panel dejan de aplicar; añade los TXT de certificado en Cloudflare.</li><li>Sin registro ICP posible; tu servidor debe estar fuera de China continental.</li></ul>`,
"Tutorial de delegación NS a Cloudflare: subdominio plan NS $4.99/año, gestiona tu DNS excepto MX, pasos y normas.","/es/ns-cloudflare");
const ES_VS = pageLang("es","Subdominio o dominio: ¿alquilar o comprar? | haomingzu",
`<p>Un dominio (ejemplo.com) se compra en un registrador y es totalmente tuyo. Un subdominio (xxx.yunzu.de) se alquila bajo nuestro dominio, exclusivo durante el periodo.</p>
<h2>Comparación</h2><ul><li><strong>Precio:</strong> subdominio DNS $2.99/año, NS $4.99/año; un dominio depende del sufijo y el nombre, renovación aparte y nombres premium más caros.</li><li><strong>Propiedad:</strong> el dominio es tu activo y puede cambiar de registrador; el subdominio es nuestro, alquilado en exclusiva y liberado si no renuevas.</li><li><strong>Registro ICP:</strong> un subdominio no puede obtenerlo; usa un servidor fuera de China continental.</li><li><strong>Uso:</strong> valida un proyecto, blog, NAS o prueba con subdominio; construye marca a largo plazo con dominio propio.</li></ul>
<p>Primero alquila, luego compra: prueba el proyecto en un subdominio y después pasa el DNS a tu dominio. Antes de comprar, comprueba precio inicial, renovación y marca premium nombre a nombre.</p>`,
"Subdominio o dominio: precio, propiedad, registro ICP y uso. Subdominios desde $2.99/año, primero alquila y luego compra.","/es/vs");
Object.assign(PAGES,{"/en/nas":EN_NAS,"/en/ns-cloudflare":EN_NSCF,"/en/vs":EN_VS,"/es/nas":ES_NAS,"/es/ns-cloudflare":ES_NSCF,"/es/vs":ES_VS});

const EMAIL = page("同名邮箱：收件版 ¥9.9/年，收发版 ¥39/年", `
<p>租二级域名可加购同名邮箱：租 <strong>xxx.yunzu.de</strong>，邮箱就是 <strong>xxx@yunzu.de</strong>（.haomingzu.top 同理）。一个名字，域名邮箱一体。</p>
<h2>收件版 ¥9.9/年</h2>
<p>邮件转发到你自己的邮箱（QQ/Gmail 等），只能收不能发，人工开通。适合注册账号、收通知、对外留联系方式，保护真实邮箱。付款前请先联系 admin@haomingzu.com 确认可开通状态。</p>
<h2>收发版 ¥39/年</h2>
<p>能收能发，人工开通后告知使用方式与发信额度。适合个人品牌、小团队对外联系。付款前请先联系 admin@haomingzu.com 确认可开通状态。</p>
<h2>规则</h2>
<ul><li>只开与所租二级域名同名的邮箱，一户一个；</li>
<li>禁止私开邮箱：所有版本（含 NS 版）不得自行在所租域名及其子域设置 MX 记录或私开邮箱，巡查发现警告限期删除，逾期或再犯停解析封号；</li>
<li>禁止垃圾邮件、诈骗、钓鱼等违法用途；</li>
<li>域名违规，邮箱一起封停，不退款；邮箱违规同理；</li>
<li>收发版新开先审核，发信额度不可转让。</li></ul>
<p><a href="/subdomain">先选二级域名</a>，开通时加购邮箱。</p>`,
"同名邮箱加购：租 xxx.yunzu.de 配 xxx@yunzu.de，收件版 ¥9.9/年转发收信，收发版 ¥39/年能收能发，域名违规邮箱一起封。","/email");
Object.assign(PAGES,{"/email":EMAIL});

// ---- 客户后台 /panel ----
const CUSTOMERS = {
  "188294.yunzu.de": { plan: "解析版 ¥9.9/年", start: "2026-12-26", expiry: "2027-12-26", zone: "yunzu.de", codeHash: "84d003fe57033e24412495d4d6aa1716ff8c2d64ed27b4548884b94d64af9ca9" },
  "ss1688.haomingzu.top": { plan: "解析版 ¥9.9/年", start: "2026-12-26", expiry: "2027-12-26", zone: "haomingzu.top", codeHash: "1db7328fabbcdc866a11d4679c14c2027201d882caa2fa07222d35fb67496844" },
};
// 已手动发出的后台码（只存哈希，绑定后写入已用标记作废）：哈希 -> 年数
const SEED_CODES = {
  "1a5fdf80f6a93a7747faf6f13d296272a504da751443d2a9d9068d02acc9a680": 1,
  "8a57d346bd23596ba9052f646a945594e19c471928794ae4cb962243ba2ace05": {years:1,plan:"ns"},
};
// 后台校验后缀：haoming.uk 2026-12-27 起下架不再售卖，仅保留给已有客户绑定/续费/改解析，勿删
const SUFFIXES = ["yunzu.de","haoming.uk","haomingzu.top"];
const RESERVED_WORDS = ["www","admin","api","mail","ftp","ns","ns1","ns2","dns","cdn","blog","shop","store","support","help","test","demo","root","system","haomingzu","haoming","abuse","postmaster","webmaster","yifa"];
const BLOCKED_WORDS = ["alipay","wechat","weixin","bank","gov","taobao","tmall","jd","qq","baidu","tencent","alibaba","apple","google","microsoft","paypal","visa","mastercard","police","gongan","casino","bet","gambling","porn","sex","xxx","phishing","login-verify","zhifubao","yinhang","duchang","bocai","seqing","zhapian"];
async function sha256hex(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function panelPage(body){return new Response(`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>客户后台 - 好名租</title><style>body{font-family:system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 16px;line-height:1.7;color:#222}input,select{width:100%;padding:10px;margin:6px 0 14px;box-sizing:border-box}button{background:#2563eb;color:#fff;border:0;padding:10px 22px;border-radius:8px;cursor:pointer}.card{border:1px solid #ddd;border-radius:12px;padding:18px;margin:16px 0}.msg{background:#fff7e6;border:1px solid #f0c36d;padding:12px;border-radius:8px}</style></head><body><h1>好名租客户后台</h1>${body}</body></html>`,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});}
// ---- 绑定存储：用 haomingzu.com 区 TXT 标记存码池/绑定关系（无 KV）----
const _zoneCache={};
async function cfZoneId(env,zone){
  if(_zoneCache[zone])return _zoneCache[zone];
  const h={authorization:"Bearer "+env.CF_API_TOKEN};
  const z=await (await fetch("https://api.cloudflare.com/client/v4/zones?name="+encodeURIComponent(zone),{headers:h})).json();
  if(!z.success||!z.result?.[0])throw new Error("zone lookup failed");
  return _zoneCache[zone]=z.result[0].id;
}
async function cfListRecords(env,zone,name,type){
  const zid=await cfZoneId(env,zone);
  const h={authorization:"Bearer "+env.CF_API_TOKEN};
  const q=`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records?name=${encodeURIComponent(name)}&per_page=50`+(type?`&type=${type}`:"");
  const r=await (await fetch(q,{headers:h})).json();
  if(!r.success)throw new Error("records lookup failed");
  return {zid,records:r.result||[]};
}
async function cfUpsertTxt(env,name,content){
  const {zid,records}=await cfListRecords(env,"haomingzu.com",name,"TXT");
  const h={authorization:"Bearer "+env.CF_API_TOKEN,"content-type":"application/json"};
  const payload=JSON.stringify({type:"TXT",name,content,ttl:300});
  const res=records[0]
    ? await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records/${records[0].id}`,{method:"PUT",headers:h,body:payload})
    : await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records`,{method:"POST",headers:h,body:payload});
  const j=await res.json(); if(!j.success)throw new Error("txt save failed");
  return true;
}
async function cfDeleteRecord(env,zone,id){
  const zid=await cfZoneId(env,zone);
  const h={authorization:"Bearer "+env.CF_API_TOKEN};
  const j=await (await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records/${id}`,{method:"DELETE",headers:h})).json();
  return !!j.success;
}
async function codeMarkerName(codeHash){return "_code-"+codeHash.slice(0,32)+".haomingzu.com";}
async function boundMarkerName(domain){return "_bound-"+(await sha256hex("bound:"+domain)).slice(0,32)+".haomingzu.com";}
async function contactMarkerName(domain){return "_contact-"+(await sha256hex("contact:"+domain)).slice(0,32)+".haomingzu.com";}
async function warnMarkerName(domain){return "_warn-"+(await sha256hex("warn:"+domain)).slice(0,32)+".haomingzu.com";}
// 预置警告（管理员在后台设置/清除后以 TXT 标记为准，清除写 cleared 覆盖预置）
const PRESET_WARNINGS={
  "5ztoken.yunzu.de":{text:"巡查发现该域名用于中转TOKEN服务，属服务条款禁止的违规用途。请于2027年1月6日前停止该用途并解除相关解析指向，逾期停解析、封号且不退款；合规用途可继续使用。",deadline:"2027-01-06"},
  "188294.yunzu.de":{text:"巡查发现该域名运行盲盒开盒抽奖玩法，属服务条款禁止的变相博彩（盲盒抽奖、拆卡、竞猜等）。请于2027年1月7日前下线该玩法或迁走域名，逾期停解析、封号且不退款；合规用途可继续使用。",deadline:"2027-01-07"},
};
function validEmail(e){return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(e)&&e.length<=254;}
async function getContactEmail(env,domain){
  if(!env||!env.CF_API_TOKEN)return null;
  try{const c=await getTxtContent(env,await contactMarkerName(domain));return c&&validEmail(c)?c:null;}catch{return null;}
}
async function getWarning(env,domain){
  if(env&&env.CF_API_TOKEN){
    try{
      const c=await getTxtContent(env,await warnMarkerName(domain));
      if(c==="cleared")return null;
      if(c){const i=c.lastIndexOf("|");const text=decodeURIComponent(i>0?c.slice(0,i):c);const deadline=i>0?c.slice(i+1):"";if(text)return {text,deadline};}
    }catch{}
  }
  return PRESET_WARNINGS[domain]||null;
}
async function getTxtContent(env,name){
  const {records}=await cfListRecords(env,"haomingzu.com",name,"TXT");
  return records[0]?String(records[0].content).replace(/^"|"$/g,""):null;
}
// 查码：返回 {years} 未用 / {used:true} 已用 / null 无效
async function lookupCode(env,code){
  const hash=await sha256hex(code);
  const marker=await getTxtContent(env,await codeMarkerName(hash));
  if(marker){
    if(marker.startsWith("used:"))return {used:true,hash};
    const m=marker.match(/^unused:(\d+)(?::([0-9.]+|premium|ns))?$/); if(m){const years=Math.max(1,parseInt(m[1])||1);const amount=m[2]==="premium"?99*years:(parseFloat(m[2])||0);return {years,amount,premium:amount>=99*years,plan:m[2]==="ns"?"ns":"dns",hash};}
    return null;
  }
  if(SEED_CODES[hash]){const v=SEED_CODES[hash];return typeof v==="object"?{years:v.years,plan:v.plan,hash}:{years:v,hash};}
  return null;
}
async function lookupBoundCustomer(env,domain){
  const content=await getTxtContent(env,await boundMarkerName(domain));
  if(!content)return null;
  const parts=content.split("|"); // v1|codeHash|start|expiry|years
  if(parts[0]!=="v1"||!parts[1])return null;
  const zone=SUFFIXES.find(z=>domain.endsWith("."+z)); if(!zone)return null;
  const isNs=parts[5]==="ns";return {domain,plan:isNs?"NS版 ¥19.9/年":"解析版 ¥9.9/年",planType:isNs?"ns":"dns",start:parts[2]||"",expiry:parts[3]||"",zone,codeHash:parts[1]};
}
async function lookupCustomer(env,domain,code){
  if(!domain||!code)return null;
  const hash=await sha256hex(code);
  const c=CUSTOMERS[domain];
  if(c)return hash===c.codeHash?{domain,...c}:null;
  if(!env||!env.CF_API_TOKEN)return null;
  try{const b=await lookupBoundCustomer(env,domain);return b&&b.codeHash===hash?b:null;}catch{return null;}
}
function todayCN(){return new Date(Date.now()+8*3600*1000).toISOString().slice(0,10);}
function addYears(dateStr,years){const d=new Date(dateStr+"T00:00:00Z");d.setUTCFullYear(d.getUTCFullYear()+years);return d.toISOString().slice(0,10);}
function validateBindDomain(domain){
  const zone=SUFFIXES.find(z=>domain.endsWith("."+z));
  if(!zone)return {error:"域名后缀不对，请填写你租用的完整域名。"};
  const prefix=domain.slice(0,-(zone.length+1));
  if(prefix.includes("."))return {error:"只能绑一层名字，如 abc123."+zone+"。"};
  if(!/^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(prefix)||prefix.includes("--"))
    return {error:"名字格式不对，只用小写字母、数字、连字符，且不能以连字符开头或结尾。"};
  if(RESERVED_WORDS.includes(prefix)||BLOCKED_WORDS.some(w=>prefix.includes(w)))
    return {error:"这个名字含保留/品牌词，不能注册。如为正规用途请联系 admin@haomingzu.com。"};
  return {zone,prefix};
}
async function authCustomer(request,env){
  const cookie=request.headers.get("cookie")||"";
  const m=cookie.match(/(?:^|;\s*)panel=([^;]+)/); if(!m) return null;
  try{const [domain,code]=decodeURIComponent(m[1]).split("|");return await lookupCustomer(env,domain,code);}catch{return null;}
}
async function cfRecords(env,customer){
  if(!env||!env.CF_API_TOKEN) return null;
  const zid=await cfZoneId(env,customer.zone);
  const h={authorization:"Bearer "+env.CF_API_TOKEN};
  const seen=new Map();
  for(const q of [`name=${encodeURIComponent(customer.domain)}`,`name.endswith=${encodeURIComponent("."+customer.domain)}`]){
    const r=await (await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records?${q}&per_page=100`,{headers:h})).json();
    if(!r.success) throw new Error("records lookup failed");
    for(const rec of (r.result||[])) if(rec.name===customer.domain||rec.name.endsWith("."+customer.domain)) seen.set(rec.id,rec);
  }
  const records=[...seen.values()].sort((a,b)=>a.name.localeCompare(b.name)||a.type.localeCompare(b.type)||String(a.content).localeCompare(String(b.content)));
  return {zid,records};
}
function hostToName(customer,hostRaw){
  let host=String(hostRaw||"").trim().toLowerCase().replace(/\.+$/,"");
  if(!host||host==="@") return customer.domain;
  if(host===customer.domain) return customer.domain;
  if(host.endsWith("."+customer.domain)) host=host.slice(0,-(customer.domain.length+1));
  if(host.length>100||!/^[a-z0-9_][a-z0-9_-]*(\.[a-z0-9_][a-z0-9_-]*)*$/.test(host)) return null;
  return host+"."+customer.domain;
}
function relHost(customer,name){return name===customer.domain?"@":name.slice(0,-(customer.domain.length+1));}
// ---- /panel 前置验证（防抓包/机器人）：浏览器自动完成 JS 工作量证明后发 cookie；已登录客户免验；首页不加 ----
async function gateKey(env){return sha256hex(((env&&(env.ADMIN_CODE_PASSWORD||env.CF_API_TOKEN))||"haomingzu-panel-gate")+":panel-gate");}
async function gateCookieOk(request,env){
  const m=(request.headers.get("cookie")||"").match(/(?:^|;\s*)pgate=([^;]+)/); if(!m)return false;
  const [exp,sig]=decodeURIComponent(m[1]).split(".");
  if(!exp||!sig||+exp<Date.now())return false;
  return sig===(await sha256hex((await gateKey(env))+":"+exp)).slice(0,32);
}
async function gateChallenge(env){
  const ts=String(Date.now());
  const nonce=ts+"."+(await sha256hex((await gateKey(env))+":nonce:"+ts)).slice(0,32);
  const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>安全验证 - 好名租客户后台</title><style>body{font-family:system-ui,sans-serif;max-width:480px;margin:80px auto;padding:0 16px;line-height:1.7;color:#222;text-align:center}.spin{width:36px;height:36px;border:4px solid #dbeafe;border-top-color:#2563eb;border-radius:50%;margin:24px auto;animation:r 0.8s linear infinite}@keyframes r{to{transform:rotate(360deg)}}</style></head><body><h1>好名租客户后台</h1><div class="spin"></div><p id="msg">正在进行安全验证，请稍候…</p><noscript><p>请开启浏览器 JavaScript 后刷新，或联系 admin@haomingzu.com。</p></noscript><form id="f" method="post" action="/panel/verify"><input type="hidden" name="nonce" value="${nonce}"><input type="hidden" name="n" id="n"></form><script>
(async function(){
  var nonce=${JSON.stringify(nonce)};
  function hex(buf){return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,"0")}).join("")}
  try{
    for(var n=0;;n++){
      var h=hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(nonce+":"+n)));
      if(h.indexOf("000")===0){document.getElementById("n").value=n;document.getElementById("msg").textContent="验证通过，正在进入后台…";document.getElementById("f").submit();return;}
    }
  }catch(e){document.getElementById("msg").textContent="验证失败，请刷新重试或联系 admin@haomingzu.com。";}
})();
</script></body></html>`;
  return new Response(html,{status:403,headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","x-robots-tag":"noindex, nofollow"}});
}
async function handlePanelVerify(request,env){
  const f=await request.formData();
  const nonce=String(f.get("nonce")||""), n=String(f.get("n")||"");
  const [ts,sig]=nonce.split(".");
  const fresh=ts&&Math.abs(Date.now()-+ts)<10*60*1000;
  const sigOk=sig===(await sha256hex((await gateKey(env))+":nonce:"+ts)).slice(0,32);
  const powOk=/^\d{1,10}$/.test(n)&&(await sha256hex(nonce+":"+n)).startsWith("000");
  if(!fresh||!sigOk||!powOk) return gateChallenge(env);
  const exp=String(Date.now()+12*3600*1000);
  const cookie=exp+"."+(await sha256hex((await gateKey(env))+":"+exp)).slice(0,32);
  return new Response(null,{status:303,headers:{location:"/panel","set-cookie":`pgate=${encodeURIComponent(cookie)}; Path=/panel; HttpOnly; Secure; SameSite=Lax; Max-Age=43200`}});
}
async function handlePanel(request,env,url){
  if(url.pathname==="/panel/verify"&&request.method==="POST") return handlePanelVerify(request,env);
  if(!(await gateCookieOk(request,env))&&!(await authCustomer(request,env))) return gateChallenge(env);
  if(url.pathname==="/panel/login"&&request.method==="POST"){
    const f=await request.formData();
    const domain=String(f.get("domain")||"").trim().toLowerCase();
    const code=String(f.get("code")||"").trim().toUpperCase();
    if(!(await lookupCustomer(env,domain,code))) return panelPage(`<p class="msg">域名或访问码不正确。刚付款还没绑定的，先点「绑定开通」。</p><p><a href="/panel">返回</a></p>`);
    return new Response(null,{status:303,headers:{location:"/panel","set-cookie":`panel=${encodeURIComponent(domain+"|"+code)}; Path=/panel; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`}});
  }
  if(url.pathname==="/panel/bind"&&request.method==="POST"){
    const f=await request.formData();
    const domain=String(f.get("domain")||"").trim().toLowerCase();
    const code=String(f.get("code")||"").trim().toUpperCase();
    const email=String(f.get("email")||"").trim().toLowerCase();
    const fail=msg=>panelPage(`<p class="msg">${esc(msg)}</p><p><a href="/panel">返回客户后台</a></p>`);
    if(!validEmail(email))return fail("请填写正确的联系邮箱（绑定开通必填，仅用于到期/违规通知）。");
    const v=validateBindDomain(domain);
    if(v.error)return fail(v.error);
    if(!/^[A-Z0-9]{12}$/.test(code))return fail("后台码格式不对，应为 12 位大写字母+数字。");
    if(CUSTOMERS[domain])return fail("这个域名已被占用，换一个名字试试。");
    if(!env||!env.CF_API_TOKEN)return fail("绑定暂时不可用，请联系 admin@haomingzu.com。");
    try{
      if(await lookupBoundCustomer(env,domain))return fail("这个域名已被占用，换一个名字试试。");
      const existing=await cfRecords(env,{domain,zone:v.zone});
      if(existing.records.length)return fail("这个域名已被占用，换一个名字试试。");
      const info=await lookupCode(env,code);
      if(!info)return fail("后台码不正确。刚在爱发电付款还没拿到码的，请联系 admin@haomingzu.com 人工发码（告知订单号、名字、版本）。");
      if(info.used)return fail("这个后台码已经用过了，不能重复绑定。");
      if(v.prefix.length<6&&!info.premium)return fail("这是短名精品，需精品价付款（¥99–299/年）对应的后台码。普通码请绑 6 位及以上名字，或联系 admin@haomingzu.com。");
      const start=todayCN(), expiry=addYears(start,info.years);
      await cfUpsertTxt(env,await boundMarkerName(domain),`v1|${info.hash}|${start}|${expiry}|${info.years}${info.plan==="ns"?"|ns":""}`);
      try{await cfUpsertTxt(env,await contactMarkerName(domain),email);}catch(e){}
      await cfUpsertTxt(env,await codeMarkerName(info.hash),`used:${domain}`);
      return new Response(null,{status:303,headers:{location:"/panel","set-cookie":`panel=${encodeURIComponent(domain+"|"+code)}; Path=/panel; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`}});
    }catch(e){return fail("绑定失败，请稍后再试或联系 admin@haomingzu.com。");}
  }
  const customer=await authCustomer(request,env);
  if(!customer){
    return panelPage(`<div class="card"><form method="post"><label>你的域名<input name="domain" placeholder="如 abc123.yunzu.de" required></label><label>访问码<input name="code" placeholder="12 位后台码" required></label><label>联系邮箱（绑定开通必填，登录不用填）<input name="email" type="email" placeholder="如 you@example.com"></label><p style="margin:0 0 12px;font-size:14px;color:#555">联系邮箱仅用于到期/违规通知，不作他用。</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button formaction="/panel/bind">绑定开通</button><button formaction="/panel/login">登录后台</button></div><p style="margin:12px 0 0">刚付款先点「绑定开通」，绑好后用域名+码点「登录后台」。后台码只能用一次。</p></form></div>
    <p>刚在爱发电付款还没码？请联系 admin@haomingzu.com 人工发码（告知订单号、想要的名字和版本）。不懂或丢失也联系该邮箱。</p>`);
  }
  let notice="";
  if(url.pathname==="/panel/contact"&&request.method==="POST"){
    const f=await request.formData();
    const email=String(f.get("email")||"").trim().toLowerCase();
    if(!validEmail(email)) notice="联系邮箱格式不对，请检查后重试。";
    else if(!env||!env.CF_API_TOKEN) notice="保存暂时不可用，请联系管理员 admin@haomingzu.com。";
    else{try{await cfUpsertTxt(env,await contactMarkerName(customer.domain),email);notice="联系邮箱已保存，仅用于到期/违规通知。";}catch(e){notice="保存失败，请联系管理员 admin@haomingzu.com。";}}
  }
  if(url.pathname==="/panel/record/delete"&&request.method==="POST"){
    const f=await request.formData(); const id=String(f.get("id")||"");
    if(!env||!env.CF_API_TOKEN) notice="删除暂时不可用，请联系管理员 admin@haomingzu.com。";
    else{
      try{
        const {records}=await cfRecords(env,customer);
        const rec=records.find(r=>r.id===id);
        if(!rec) notice="这条记录不存在或不属于你的域名。";
        else notice=await cfDeleteRecord(env,customer.zone,id)?`已删除：${relHost(customer,rec.name)} ${rec.type} → ${rec.content}`:"删除失败，请联系管理员 admin@haomingzu.com。";
      }catch(e){notice="删除失败，请联系管理员 admin@haomingzu.com。";}
    }
  }
  if(url.pathname==="/panel/record"&&request.method==="POST"){
    const f=await request.formData();
    const type=String(f.get("type")||"A").toUpperCase();
    let content=String(f.get("content")||"").trim(); if(type!=="TXT")content=content.replace(/\.+$/,"");
    const name=hostToName(customer,f.get("host"));
    const priority=Math.min(65535,Math.max(0,parseInt(f.get("priority")||"10")||10));
    const hostOk=/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i.test(content);
    const valid=(type==="A"&&/^(\d{1,3}\.){3}\d{1,3}$/.test(content)&&content.split(".").every(x=>+x<=255))||(type==="AAAA"&&/^[0-9a-fA-F:]+$/.test(content)&&content.includes(":"))||((type==="CNAME"||type==="NS"||type==="MX")&&hostOk)||(type==="TXT"&&content.length>0&&content.length<=500);
    if(!name) notice="主机记录格式不对，填 @、www、_acme-challenge 这类名字。";
    else if(!["A","AAAA","CNAME","TXT","NS","MX"].includes(type)||!valid) notice="解析目标格式不正确，请检查后重试。";
    else if(type==="NS"&&customer.planType!=="ns") notice="NS 记录是 NS版功能，解析版请用 A/CNAME/TXT。升级联系 admin@haomingzu.com。";
    else if(type==="MX") notice=`禁止私设 MX 邮箱记录（所有版本含 NS 版）。邮箱请开通同名邮箱 ${customer.domain.split(".")[0]}@${customer.zone}：收件版 ¥9.9/年、收发版 ¥39/年，加购联系 admin@haomingzu.com。`;
    else if(!env||!env.CF_API_TOKEN) notice=`解析开通待管理员处理：请把目标 ${relHost(customer,name)} ${type} → ${content} 发给 admin@haomingzu.com，我们尽快为您设置。`;
    else{
      try{
        const {zid,records}=await cfRecords(env,customer);
        if(records.length>=50) notice="记录已达 50 条上限，请先删除不用的。";
        else if(records.some(r=>r.name===name&&r.type===type&&String(r.content).replace(/^"|"$/g,"")===content)) notice="这条记录已经存在，不用重复添加。";
        else{
          const h={authorization:"Bearer "+env.CF_API_TOKEN,"content-type":"application/json"};
          const useProxy=(type==="A"||type==="AAAA"||type==="CNAME")&&String(f.get("proxied")||"")==="on";
          const body={type,name,content,ttl:useProxy?1:300,proxied:useProxy}; if(type==="MX")body.priority=priority;
          const res=await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records`,{method:"POST",headers:h,body:JSON.stringify(body)});
          const j=await res.json();
          notice=j.success?`已添加：${relHost(customer,name)} ${type} → ${content}${type==="MX"?"（优先级 "+priority+"）":(type==="A"||type==="AAAA"||type==="CNAME")?(useProxy?"（橙云代理）":"（灰云直连）"):""}，几分钟后生效。`:"保存失败："+((j.errors||[]).map(e=>e.message).join("；")||"请联系管理员 admin@haomingzu.com。");
        }
      }catch(e){notice="保存失败，请联系管理员 admin@haomingzu.com。";}
    }
  }
  let recordsHtml;
  if(!env||!env.CF_API_TOKEN){
    recordsHtml=`<p class="msg">解析开通待管理员处理：提交下方表单后，请把解析目标发给 admin@haomingzu.com，我们尽快为您设置。</p>`;
  }else{
    try{
      const {records}=await cfRecords(env,customer);
      recordsHtml=records.length?`<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="text-align:left;padding:6px;border-bottom:1px solid #ddd">主机记录</th><th style="text-align:left;padding:6px;border-bottom:1px solid #ddd">类型</th><th style="text-align:left;padding:6px;border-bottom:1px solid #ddd">记录值</th><th style="padding:6px;border-bottom:1px solid #ddd"></th></tr>${records.map(r=>`<tr><td style="padding:6px;border-bottom:1px solid #eee;word-break:break-all">${esc(relHost(customer,r.name))}</td><td style="padding:6px;border-bottom:1px solid #eee">${esc(r.type)}</td><td style="padding:6px;border-bottom:1px solid #eee;word-break:break-all">${esc(r.content)}${r.type==="MX"?"（优先级 "+esc(r.priority??10)+"）":""}</td><td style="padding:6px;border-bottom:1px solid #eee"><form method="post" action="/panel/record/delete" onsubmit="return confirm('删除这条记录？')"><input type="hidden" name="id" value="${esc(r.id)}"><button style="background:#fff;color:#c00;border:1px solid #c00;padding:4px 12px">删除</button></form></td></tr>`).join("")}</table></div>`:"<p>暂无解析记录，请在下方添加。</p>";
    }catch(e){recordsHtml=`<p class="msg">解析查询暂时失败，请稍后再试或联系管理员。</p>`;}
  }
  const prefix=customer.domain.split(".")[0];
  const warning=await getWarning(env,customer.domain);
  const contactEmail=await getContactEmail(env,customer.domain);
  return panelPage(`
    ${warning?`<div style="background:#fef2f2;border:2px solid #dc2626;color:#991b1b;padding:14px;border-radius:8px;margin:16px 0"><strong>⚠ 警告通知</strong><p style="margin:8px 0 0">${esc(warning.text)}${warning.deadline?`<br>整改期限：${esc(warning.deadline)}`:""}</p></div>`:""}
    ${notice?`<p class="msg">${esc(notice)}</p>`:""}
    ${contactEmail?`<div class="card"><h2>联系邮箱</h2><p>当前：${esc(contactEmail)}（仅用于到期/违规通知）</p><form method="post" action="/panel/contact"><label>更换联系邮箱<input name="email" type="email" placeholder="如 you@example.com" required></label><button>保存</button></form></div>`:`<div class="card" style="border-color:#f0c36d;background:#fff7e6"><h2>请补填联系邮箱</h2><p>您还没有留下联系邮箱。到期提醒、违规警告需要能联系到您，邮箱仅用于到期/违规通知，不作他用。</p><form method="post" action="/panel/contact"><label>联系邮箱<input name="email" type="email" placeholder="如 you@example.com" required></label><button>保存联系邮箱</button></form></div>`}
    <div class="card"><h2>${esc(customer.domain)}</h2><p>版本：${esc(customer.plan)}<br>开通：${esc(customer.start)}<br>到期：${esc(customer.expiry)}</p>
    <p><a href="https://afdian.com/a/haomingzu" target="_blank" rel="noopener" style="display:inline-block;background:#2563eb;color:#fff;padding:10px 22px;border-radius:8px;text-decoration:none">续费一年 ¥9.9</a></p>
    <p>客户自行续费：点击上方按钮在爱发电付款（解析版 ¥9.9/年），付款后到期自动顺延一年。请付款后联系 admin@haomingzu.com 确认域名，以免续错。</p></div>
    <div class="card"><h2>当前解析</h2>${recordsHtml}
    <form method="post" action="/panel/record"><label>主机记录（@ = 域名本身，也可填 www、_acme-challenge 等）<input name="host" placeholder="@ / www / _acme-challenge" value="@"></label><label>记录类型<select name="type"><option>A</option><option>AAAA</option><option>CNAME</option><option>TXT</option>${customer.planType==="ns"?'<option>NS</option>':''}</select></label><label>记录值（A填IPv4，AAAA填IPv6，CNAME${customer.planType==="ns"?"/NS":""}填域名，TXT填文本）<input name="content" required></label><label style="display:block;margin:6px 0 14px"><input type="checkbox" name="proxied" checked style="width:auto"> 橙云代理（A/AAAA/CNAME默认开；NAS直连请取消；服务器要求直连/灰云时取消勾选）</label><button>添加记录</button></form><p style="font-size:14px;color:#555">可添加多条记录。证书验证填主机记录 _acme-challenge、类型 TXT；网站填 @ 或 www。改解析目标时先删除旧记录再添加新的。${customer.planType==="ns"?"注意：填了 NS 委派后，解析改到你的服务商那边，本页其他记录不再生效，TXT验证请在委派前或到服务商处添加。禁止私设 MX 邮箱（含 NS 委派后在自己 DNS 里设置），邮箱请开通下方同名邮箱；巡查发现警告限期删除，逾期或再犯停解析封号。":"邮箱请开通下方同名邮箱，禁止自设 MX 记录私开邮箱。"}</p></div>
    <div class="card"><h2>同名邮箱 ${esc(prefix)}@${esc(customer.zone)}</h2><p>您还没有开通同名邮箱。收件版 ¥9.9/年（转发收信），收发版 ¥39/年（能收能发）。域名违规邮箱一起封停。</p><p><a href="/email">了解同名邮箱</a>，加购请联系 admin@haomingzu.com。</p></div>
    <p>合规使用：禁止诈骗、钓鱼、赌博及变相博彩（含云购、一元购/一元夺宝、拆卡、抽卡、盲盒抽奖、竞猜、棋牌捕鱼等以小博大玩法）、色情等违法用途；禁止中转、转卖第三方 API 额度/Token 及绕过第三方平台规则的服务（如打折Token、API中转批发）；禁止私设 MX 私开邮箱（含 NS 版），邮箱只能开通同名邮箱加购。违规先警告限期整改，逾期停解析、封号、不退款；严重违规立即停用。</p>`);
}

// ---- 管理员发码 /admin-codes ----
function adminPage(body,status=200){return new Response(`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>管理员发码 - 好名租</title><style>body{font-family:system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 16px;line-height:1.7;color:#222}input{width:100%;padding:10px;margin:6px 0 14px;box-sizing:border-box}button{background:#2563eb;color:#fff;border:0;padding:10px 22px;border-radius:8px;cursor:pointer;margin:6px 8px 6px 0}.ghost{background:#fff;color:#2563eb;border:1px solid #2563eb}.card{border:1px solid #ddd;border-radius:12px;padding:18px;margin:16px 0}.msg{background:#fff7e6;border:1px solid #f0c36d;padding:12px;border-radius:8px}code{font-size:18px;letter-spacing:1px}textarea{width:100%;box-sizing:border-box;font-family:monospace;font-size:16px;line-height:1.8;padding:10px}</style></head><body><h1>好名租管理员发码</h1>${body}</body></html>`,{status,headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","x-robots-tag":"noindex, nofollow"}});}
async function adminSession(env){return env&&env.ADMIN_CODE_PASSWORD?await sha256hex(env.ADMIN_CODE_PASSWORD+":admin-codes"):null;}
async function isAdmin(request,env){
  const expected=await adminSession(env); if(!expected) return false;
  const m=(request.headers.get("cookie")||"").match(/(?:^|;\s*)admin_codes=([^;]+)/);
  return !!m&&m[1]===expected;
}
function genCode(){
  const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"; let out="";
  while(out.length<12){const b=new Uint8Array(16);crypto.getRandomValues(b);for(const x of b){if(x<252&&out.length<12)out+=chars[x%36];}}
  return out;
}
async function handleAdminCodes(request,env,url){
  if(url.pathname==="/admin-codes/login"&&request.method==="POST"){
    const f=await request.formData();
    const pw=String(f.get("password")||"");
    if(!env||!env.ADMIN_CODE_PASSWORD) return adminPage(`<p class="msg">管理员密码尚未配置。</p>`,503);
    if(await sha256hex(pw)!==await sha256hex(env.ADMIN_CODE_PASSWORD)) return adminPage(`<p class="msg">密码不正确。</p><p><a href="/admin-codes">返回登录</a></p>`,401);
    return new Response(null,{status:303,headers:{location:"/admin-codes","set-cookie":`admin_codes=${await adminSession(env)}; Path=/admin-codes; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`}});
  }
  if(url.pathname==="/admin-codes/logout"){
    return new Response(null,{status:303,headers:{location:"/admin-codes","set-cookie":"admin_codes=; Path=/admin-codes; HttpOnly; Secure; SameSite=Strict; Max-Age=0"}});
  }
  if(url.pathname==="/admin-codes/set-root-dns"&&request.method==="POST"&&(await isAdmin(request,env))){
    const out=[];
    for(const name of ["haoming.uk","www.haoming.uk"]){
      const {zid,records}=await cfListRecords(env,"haoming.uk",name,"A");
      const h={authorization:"Bearer "+env.CF_API_TOKEN,"content-type":"application/json"};
      const payload=JSON.stringify({type:"A",name,content:"43.160.192.182",ttl:300,proxied:false});
      const res=records[0]
        ? await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records/${records[0].id}`,{method:"PUT",headers:h,body:payload})
        : await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records`,{method:"POST",headers:h,body:payload});
      const j=await res.json();
      out.push({name,success:!!j.success,content:j.result?.content,proxied:j.result?.proxied,errors:j.errors});
    }
    return new Response(JSON.stringify(out),{headers:{"content-type":"application/json","cache-control":"no-store"}});
  }
  if(!(await isAdmin(request,env))){
    const status=url.pathname==="/admin-codes/generate"?401:200;
    return adminPage(`${status===401?'<p class="msg">请先登录。</p>':""}<form method="post" action="/admin-codes/login"><label>管理员密码<input type="password" name="password" required autocomplete="current-password"></label><button>登录</button></form>`,status);
  }
  let codes=[],genNote="";
  if(url.pathname==="/admin-codes/warn"&&request.method==="POST"){
    const f=await request.formData();
    const domain=String(f.get("domain")||"").trim().toLowerCase();
    const text=String(f.get("text")||"").trim();
    const deadline=String(f.get("deadline")||"").trim();
    const action=String(f.get("action")||"set");
    try{
      if(!SUFFIXES.some(z=>domain.endsWith("."+z))) genNote="警告域名后缀不对。";
      else if(action==="clear"){await cfUpsertTxt(env,await warnMarkerName(domain),"cleared");genNote=`已清除 ${domain} 的警告。`;}
      else if(!text||text.length>400) genNote="警告文本不能为空且不超过400字。";
      else if(deadline&&!/^\d{4}-\d{2}-\d{2}$/.test(deadline)) genNote="期限格式应为 YYYY-MM-DD。";
      else{await cfUpsertTxt(env,await warnMarkerName(domain),encodeURIComponent(text)+"|"+deadline);genNote=`已给 ${domain} 设置警告，客户登录后台顶部可见。`;}
    }catch(e){genNote="设置警告失败，请稍后再试。";}
  }
  if(url.pathname==="/admin-codes/generate"&&request.method==="POST"){
    const f=await request.formData();
    const count=String(f.get("count")||"1")==="20"?20:1;
    const years=Math.min(10,Math.max(1,parseInt(f.get("years")||"1")||1));
    const premium=String(f.get("kind")||"")==="premium";const isNs=String(f.get("kind")||"")==="ns";
    codes=Array.from({length:count},genCode);
    if(env&&env.CF_API_TOKEN){
      try{for(const c of codes)await cfUpsertTxt(env,await codeMarkerName(await sha256hex(c)),`unused:${years}${premium?":premium":isNs?":ns":""}`);
      genNote=`已存入码池（${premium?"短名精品":isNs?"NS版":"解析版"} ${years} 年），客户可在客户后台绑定开通，码只能用一次。`;}
      catch(e){genNote="码已生成但存入码池失败，请勿发出，稍后重试。";}
    }else genNote="未配置 CF_API_TOKEN，码未存入码池，请勿发出。";
  }
  if(url.pathname==="/admin-codes/unbind"&&request.method==="POST"){
    const f=await request.formData();
    const domain=String(f.get("domain")||"").trim().toLowerCase();
    try{
      const bound=await lookupBoundCustomer(env,domain);
      const bm=await cfListRecords(env,"haomingzu.com",await boundMarkerName(domain),"TXT");
      for(const r of bm.records)await cfDeleteRecord(env,"haomingzu.com",r.id);
      if(bound){
        const cm=await cfListRecords(env,"haomingzu.com",await codeMarkerName(bound.codeHash),"TXT");
        for(const r of cm.records)await cfDeleteRecord(env,"haomingzu.com",r.id);
        const dr=await cfRecords(env,bound);
        for(const r of dr.records)await cfDeleteRecord(env,bound.zone,r.id);
      }
      genNote=bound?`已解绑 ${domain}，域名和码已释放。`:`${domain} 没有绑定记录。`;
    }catch(e){genNote="解绑失败，请稍后再试。";}
  }
  if(url.pathname==="/admin-codes/set-a"&&request.method==="POST"){
    const f=await request.formData();
    const name=String(f.get("name")||"").trim().toLowerCase().replace(/\.+$/,"");
    const content=String(f.get("content")||"").trim();
    const proxied=String(f.get("proxied")||"")==="on";
    const zone=[...SUFFIXES,"haomingzu.com"].find(z=>name.endsWith("."+z));
    try{
      if(!zone||!/^[a-z0-9][a-z0-9_-]*(\.[a-z0-9][a-z0-9_-]*)+$/.test(name)||!/^(\d{1,3}\.){3}\d{1,3}$/.test(content)||!content.split(".").every(x=>+x<=255)) genNote="A记录格式不对。";
      else{
        const {zid,records}=await cfListRecords(env,zone,name,"A");
        const h={authorization:"Bearer "+env.CF_API_TOKEN,"content-type":"application/json"};
        const payload=JSON.stringify({type:"A",name,content,ttl:proxied?1:300,proxied});
        const res=records[0]
          ? await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records/${records[0].id}`,{method:"PUT",headers:h,body:payload})
          : await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records`,{method:"POST",headers:h,body:payload});
        const j=await res.json();
        if(j.success){for(const r of records.slice(1))await cfDeleteRecord(env,zone,r.id);}
        genNote=j.success?`已设置A：${name} → ${content}（${proxied?"橙云代理":"灰云不代理"}，TTL ${j.result?.ttl}）`:"设置失败："+((j.errors||[]).map(e=>e.message).join("；")||"请重试");
      }
    }catch(e){genNote="设置A记录失败，请稍后再试。";}
  }
  if(url.pathname==="/admin-codes/dns"&&request.method==="POST"){
    const f=await request.formData();
    const name=String(f.get("name")||"").trim().toLowerCase().replace(/\.+$/,"");
    const content=String(f.get("content")||"").trim();
    const zone=[...SUFFIXES,"haomingzu.com"].find(z=>name===z||name.endsWith("."+z));
    try{
      if(!zone||!/^[a-z0-9_][a-z0-9_-]*(\.[a-z0-9_][a-z0-9_-]*)+$/.test(name)||!content||content.length>500) genNote="TXT记录格式不对。";
      else{
        const {zid,records}=await cfListRecords(env,zone,name,"TXT");
        if(records.some(r=>String(r.content).replace(/^"|"$/g,"")===content)) genNote=`TXT已存在：${name} → ${content}`;
        else{
          const h={authorization:"Bearer "+env.CF_API_TOKEN,"content-type":"application/json"};
          const res=await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records`,{method:"POST",headers:h,body:JSON.stringify({type:"TXT",name,content,ttl:300})});
          const j=await res.json();
          genNote=j.success?`已添加TXT：${name} → ${content}`:"添加失败："+((j.errors||[]).map(e=>e.message).join("；")||"请重试");
        }
      }
    }catch(e){genNote="添加TXT失败，请稍后再试。";}
  }
  let custHtml="";
  try{
    const domains=new Set(Object.keys(CUSTOMERS));
    if(env&&env.CF_API_TOKEN){
      const zid=await cfZoneId(env,"haomingzu.com");
      const h={authorization:"Bearer "+env.CF_API_TOKEN};
      for(let page=1;page<=5;page++){
        const r=await (await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records?type=TXT&per_page=100&page=${page}`,{headers:h})).json();
        if(!r.success)break;
        for(const rec of (r.result||[])){
          const c=String(rec.content).replace(/^"|"$/g,"");
          if(rec.name.startsWith("_code-")&&c.startsWith("used:"))domains.add(c.slice(5));
        }
        if(!r.result||r.result.length<100)break;
      }
    }
    const rows=[];
    for(const d of [...domains].sort()){
      const em=await getContactEmail(env,d);
      const wn=await getWarning(env,d);
      rows.push(`<tr><td style="padding:6px;border-bottom:1px solid #eee;word-break:break-all">${esc(d)}</td><td style="padding:6px;border-bottom:1px solid #eee;word-break:break-all">${em?esc(em):"未留"}</td><td style="padding:6px;border-bottom:1px solid #eee">${wn?`<span style="color:#c00">警告中${wn.deadline?"（期限 "+esc(wn.deadline)+"）":""}</span>`:"无"}</td></tr>`);
    }
    custHtml=`<div class="card"><h2>客户与联系邮箱</h2><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="text-align:left;padding:6px;border-bottom:1px solid #ddd">域名</th><th style="text-align:left;padding:6px;border-bottom:1px solid #ddd">联系邮箱</th><th style="text-align:left;padding:6px;border-bottom:1px solid #ddd">警告</th></tr>${rows.join("")}</table></div></div><div class="card"><h2>设置/清除后台警告</h2><form method="post" action="/admin-codes/warn"><label>客户域名<input name="domain" placeholder="如 abc123.yunzu.de" required></label><label>警告文本<textarea name="text" rows="3" placeholder="如：巡查发现违规用途，请于期限前整改，逾期停解析封号不退款。"></textarea></label><label>整改期限<input name="deadline" placeholder="如 2027-01-02"></label><button name="action" value="set">设置警告</button><button class="ghost" name="action" value="clear">清除警告</button></form><p>警告显示在客户后台顶部红色横幅。清除后预置警告也不再显示。</p></div>`;
  }catch(e){custHtml=`<p class="msg">客户列表查询失败。</p>`;}
  const list=(genNote?`<p class="msg">${esc(genNote)}</p>`:"")+(codes.length?`<div class="card"><h2>已生成 ${codes.length} 个后台码</h2><textarea id="codes" rows="${Math.min(codes.length,20)}" readonly>${codes.join("\n")}</textarea><br><button type="button" onclick="var t=document.getElementById('codes');t.select();if(navigator.clipboard){navigator.clipboard.writeText(t.value).then(function(){document.getElementById('copied').textContent='已复制';});}else{document.execCommand('copy');document.getElementById('copied').textContent='已复制';}">复制全部</button><span id="copied"></span><ul>${codes.map(c=>`<li><code>${c}</code></li>`).join("")}</ul></div>`:"");
  return adminPage(`${list}${custHtml}<div class="card"><h2>生成后台码</h2><form method="post" action="/admin-codes/generate"><label>码类型<select name="kind" style="width:100%;padding:10px;margin:6px 0 14px"><option value="normal">解析版码 ¥9.9/年</option><option value="ns">NS版码 ¥19.9/年</option><option value="premium">短名精品码</option></select></label><button name="count" value="1">生成 1 个</button><button class="ghost" name="count" value="20">批量生成 20 个</button></form><p>12 位大写字母+数字。生成后发给客户，客户在客户后台填域名+后台码点「绑定开通」自助开通，码只能用一次。</p></div><div class="card"><h2>解绑域名</h2><form method="post" action="/admin-codes/unbind"><label>域名<input name="domain" placeholder="如 abc123.yunzu.de" required></label><button class="ghost">解绑释放</button></form></div><div class="card"><h2>设置A记录</h2><form method="post" action="/admin-codes/set-a"><label>完整主机名<input name="name" placeholder="如 abc123.yunzu.de" required></label><label>IPv4地址<input name="content" placeholder="如 1.2.3.4" required></label><label style="display:block;margin:6px 0 14px"><input type="checkbox" name="proxied" style="width:auto"> 橙云代理（不勾=灰云直连）</label><button>设置A记录</button></form></div><div class="card"><h2>加TXT验证记录</h2><form method="post" action="/admin-codes/dns"><label>完整主机名<input name="name" placeholder="如 _dnspodcheck.yunzu.de" required></label><label>TXT值<input name="content" required></label><button>添加TXT</button></form></div><p><a href="/admin-codes/logout">退出登录</a></p>`);
}

// ---- 爱发电自动发码 /webhook/afdian + /claim ----
const AFDIAN_PUBLIC_KEY_PEM=`-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwwdaCg1Bt+UKZKs0R54y
lYnuANma49IpgoOwNmk3a0rhg/PQuhUJ0EOZSowIC44l0K3+fqGns3Ygi4AfmEfS
4EKbdk1ahSxu7Zkp2rHMt+R9GarQFQkwSS/5x1dYiHNVMiR8oIXDgjmvxuNes2Cr
8fw9dEF0xNBKdkKgG2qAawcN1nZrdyaKWtPVT9m2Hl0ddOO9thZmVLFOb9NVzgYf
jEgI+KWX6aY19Ka/ghv/L4t1IXmz9pctablN5S0CRWpJW3Cn0k6zSXgjVdKm4uN7
jRlgSRaf/Ind46vMCm3N2sgwxu/g3bnooW+db0iLo13zzuvyn727Q3UDQ0MmZcEW
MQIDAQAB
-----END PUBLIC KEY-----`;
function b64ToBytes(b64){const bin=atob(b64.replace(/\s/g,""));const out=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);return out;}
async function verifyAfdianSign(env,signStr,signB64){
  try{
    const pem=(env&&env.AFDIAN_PUBLIC_KEY_PEM)||AFDIAN_PUBLIC_KEY_PEM;
    const der=b64ToBytes(pem.replace(/-----[^-]+-----/g,""));
    const key=await crypto.subtle.importKey("spki",der,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["verify"]);
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5",key,b64ToBytes(signB64),new TextEncoder().encode(signStr));
  }catch{return false;}
}
async function orderCode(env,orderNo){
  const secret=(env&&env.ADMIN_CODE_PASSWORD)||"";
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const mac=new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode("afdian-order:"+orderNo)));
  const chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let out="";
  for(const x of mac){if(out.length>=12)break;out+=chars[x%36];}
  return out;
}
async function orderMarkerName(orderNo){return "_afdian-"+(await sha256hex("afdian:"+orderNo)).slice(0,32)+".haomingzu.com";}
async function markOrderPaid(env,order){
  const orderNo=String(order.out_trade_no);
  if(env&&env.ORDERS){ // KV 绑定后优先用 KV
    const existing=await env.ORDERS.get("order:"+orderNo);
    if(!existing)await env.ORDERS.put("order:"+orderNo,JSON.stringify({code:await orderCode(env,orderNo),amount:String(order.total_amount),month:order.month||null,ts:Date.now()}));
    return true;
  }
  if(!env||!env.CF_API_TOKEN)return false;
  const name=await orderMarkerName(orderNo);
  const h={authorization:"Bearer "+env.CF_API_TOKEN,"content-type":"application/json"};
  const z=await (await fetch("https://api.cloudflare.com/client/v4/zones?name=haomingzu.com",{headers:h})).json();
  if(!z.success||!z.result?.[0])return false;
  const zid=z.result[0].id;
  const r=await (await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records?type=TXT&name=${encodeURIComponent(name)}`,{headers:h})).json();
  if(r.success&&r.result&&r.result.length)return true; // 幂等：已标记
  const res=await fetch(`https://api.cloudflare.com/client/v4/zones/${zid}/dns_records`,{method:"POST",headers:h,body:JSON.stringify({type:"TXT",name,content:"paid:"+String(order.total_amount)+":"+(order.month||""),ttl:300})});
  const j=await res.json();return !!j.success;
}
async function isOrderPaid(env,orderNo){
  if(env&&env.ORDERS)return !!(await env.ORDERS.get("order:"+orderNo));
  const name=await orderMarkerName(orderNo);
  try{
    const j=await (await fetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(name)+"&type=TXT",{headers:{accept:"application/dns-json"}})).json();
    return !!(j.Answer&&j.Answer.some(a=>String(a.data).includes("paid:")));
  }catch{return false;}
}
async function orderInfo(env,orderNo){
  try{
    let amount=null,month=null;
    if(env&&env.ORDERS){const raw=await env.ORDERS.get("order:"+orderNo);if(raw){const j=JSON.parse(raw);amount=parseFloat(j.amount);month=j.month;}}
    else{
      const name=await orderMarkerName(orderNo);
      const j=await (await fetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(name)+"&type=TXT",{headers:{accept:"application/dns-json"}})).json();
      const data=j.Answer&&j.Answer[0]&&String(j.Answer[0].data);
      const m=data&&data.match(/paid:([0-9.]+):(\d*)/); if(m){amount=parseFloat(m[1]);month=m[2]?parseInt(m[2]):null;}
    }
    if(amount&&amount>=99){const years=Math.min(10,Math.max(1,Math.round(amount/99)));return {years,amount,premium:true};}
    if(month&&month>=1)return {years:Math.min(10,month),amount:amount||0,premium:false};
    if(amount&&amount>0)return {years:Math.min(10,Math.max(1,Math.round(amount/9.9))),amount,premium:false};
  }catch(e){}
  return {years:1,amount:0,premium:false};
}
function jsonRes(obj,status=200){return new Response(JSON.stringify(obj),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});}
async function handleAfdianWebhook(request,env){
  if(request.method!=="POST")return jsonRes({ec:400,em:"method"},405);
  const raw=await request.text();
  let body;try{body=JSON.parse(raw);}catch{return jsonRes({ec:400,em:"bad json"},400);}
  const data=body.data||{};const order=data.order||{};
  const orderNo=String(order.out_trade_no||"");
  if(data.type!=="order"||!/^\d{10,40}$/.test(orderNo))return jsonRes({ec:200,em:"ignored"});
  const m=raw.match(/"total_amount"\s*:\s*"?([0-9]+(?:\.[0-9]+)?)"?/);
  const totalAmount=m?m[1]:String(order.total_amount??"");
  const signStr=orderNo+String(order.user_id||"")+String(order.plan_id||"")+totalAmount;
  if(!data.sign||!(await verifyAfdianSign(env,signStr,String(data.sign))))return jsonRes({ec:401,em:"bad sign"},401);
  if(Number(order.status)!==2)return jsonRes({ec:200,em:"not paid"});
  const ok=await markOrderPaid(env,{...order,total_amount:totalAmount});
  if(!ok)return jsonRes({ec:500,em:"store failed"},500);
  return jsonRes({ec:200,em:""});
}
async function handleClaim(request,env,url){
  let body="";
  if(request.method==="POST"){
    const f=await request.formData();
    const orderNo=String(f.get("order_no")||"").trim();
    if(!/^\d{10,40}$/.test(orderNo))body=`<p class="msg">订单号格式不对，请填爱发电订单号（纯数字）。</p>`;
    else if(await isOrderPaid(env,orderNo)){
      const code=await orderCode(env,orderNo);
      const oi=await orderInfo(env,orderNo);const years=oi.years;
      if(env&&env.CF_API_TOKEN){try{const hash=await sha256hex(code);const cur=await getTxtContent(env,await codeMarkerName(hash));if(!cur)await cfUpsertTxt(env,await codeMarkerName(hash),`unused:${years}:${oi.amount||0}`);}catch(e){}}
      body=`<div class="card"><h2>你的后台码</h2><p style="font-size:26px;letter-spacing:2px"><strong>${code}</strong></p><p>请保存好（${years} 年，码只能用一次）。去 <a href="/panel">客户后台</a> 填你想要的域名 + 这个后台码，点「绑定开通」自助开通，之后可自行改解析、续费。</p><p>不懂联系 admin@haomingzu.com。</p></div>`;
    }else body=`<p class="msg">还没查到这笔订单的付款记录。刚付款请等 1-2 分钟再试；仍不行请联系 admin@haomingzu.com。</p>`;
  }
  return panelPage(`<h2>付款后开通</h2><div class="card"><strong>开通三步：</strong><ol style="margin:8px 0;padding-left:22px"><li>在爱发电付款，记下订单号；</li><li>联系 admin@haomingzu.com，告知订单号、想要的名字和版本，人工发码；</li><li>拿到后台码后到客户后台绑定开通域名。</li></ol><p>下方表单仅供客服通知可取码时使用；一般请先邮件联系。</p><p style="margin:0">不懂再联系 <a href="mailto:admin@haomingzu.com">admin@haomingzu.com</a>。</p></div>${body}<form method="post" action="/claim"><label>爱发电订单号<input name="order_no" placeholder="如 2026122619382448100509420899" required></label><button>领取后台码</button></form><p><a href="/panel">← 回客户后台</a> · <a href="/">回首页</a></p>`);
}

// ---- 实时查询 /api/check?name=&suffix=（只查在售后缀；haoming.uk 已下架不查）----
const OFFERED_SUFFIXES = ["yunzu.de","haomingzu.top"];
async function handleCheck(url,env){
  const name=String(url.searchParams.get("name")||"").trim().toLowerCase();
  const suffix=String(url.searchParams.get("suffix")||"").trim().toLowerCase().replace(/^\./,"");
  if(!OFFERED_SUFFIXES.includes(suffix))return jsonRes({status:"invalid",error:"suffix"},400);
  const domain=name+"."+suffix;
  if(!/^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(name)||name.includes("--"))
    return jsonRes({status:"invalid",name,suffix,domain},400);
  if(RESERVED_WORDS.includes(name)||BLOCKED_WORDS.some(w=>name.includes(w)))
    return jsonRes({status:"reserved",name,suffix,domain});
  if(CUSTOMERS[domain])return jsonRes({status:"taken",name,suffix,domain});
  if(!env||!env.CF_API_TOKEN)return jsonRes({status:"error",name,suffix,domain},503);
  try{
    if(await lookupBoundCustomer(env,domain))return jsonRes({status:"taken",name,suffix,domain});
    const existing=await cfRecords(env,{domain,zone:suffix});
    if(existing.records.length)return jsonRes({status:"taken",name,suffix,domain});
  }catch(e){return jsonRes({status:"error",name,suffix,domain},503);}
  const premium=name.length<6;
  return jsonRes({status:premium?"premium":"available",premium,name,suffix,domain});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/check") return handleCheck(url, env);
    if (url.pathname === "/webhook/afdian") return handleAfdianWebhook(request, env);
    if (url.pathname === "/claim") return handleClaim(request, env, url);
    if (url.pathname === "/admin-codes" || url.pathname.startsWith("/admin-codes/")) return handleAdminCodes(request, env, url);
    if (url.pathname === "/panel" || url.pathname.startsWith("/panel/")) return handlePanel(request, env, url);
    if (PAGES[url.pathname]) {
      return new Response(PAGES[url.pathname], {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300", "x-content-type-options": "nosniff" },
      });
    }
    if (url.pathname === "/favicon.svg") return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2563eb"/><text x="32" y="44" font-size="34" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="700">好</text></svg>', {headers:{"content-type":"image/svg+xml","cache-control":"public, max-age=86400"}});
    if (url.pathname === "/og.svg") return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#1d4ed8"/><text x="600" y="280" font-size="92" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="700">好名租 haomingzu.com</text><text x="600" y="380" font-size="48" text-anchor="middle" fill="#dbeafe" font-family="sans-serif">二级域名出租 ¥9.9/年起</text></svg>', {headers:{"content-type":"image/svg+xml","cache-control":"public, max-age=86400"}});
    if (url.pathname === "/sitemap.xml") return new Response(SITEMAP, {headers:{"content-type":"application/xml; charset=utf-8"}});
    if (url.pathname === "/robots.txt") return new Response(ROBOTS, {headers:{"content-type":"text/plain; charset=utf-8"}});
    if (url.pathname === "/" + INDEXNOW_KEY + ".txt") return new Response(INDEXNOW_KEY, {headers:{"content-type":"text/plain"}});
    if (url.pathname === "/llms.txt") return new Response(LLMS, {headers:{"content-type":"text/plain; charset=utf-8"}});
    if (url.pathname !== "/" && url.pathname !== "/index.html") {
      return new Response("Not Found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    return new Response(HTML, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin",
      },
    });
  },
};
