// 好名租 haomingzu.com — Cloudflare Worker (single file)
// 二级域名出租 + 域名导购。查询为前端演示，正式开通筹备中。

const HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>好名租 haomingzu.com — 二级域名出租与域名导购</title>
<meta name="description" content="好名租提供 xxx.yunzu.de、xxx.haoming.uk、xxx.haomingzu.top 二级域名出租：解析版 ¥9.9/年、NS版 ¥19.9/年、短名 ¥99–299/年，中文面板、DDNS、合规巡查。另有 Spaceship 等海外域名注册导购。">
<meta name="keywords" content="二级域名,子域名出租,haomingzu,域名导购,Spaceship,DDNS,NS托管">
<link rel="canonical" href="https://haomingzu.com/">
<meta property="og:type" content="website">
<meta property="og:title" content="好名租 haomingzu.com — 二级域名出租">
<meta property="og:description" content="解析版 ¥9.9/年，NS版 ¥19.9/年。三后缀可选：.yunzu.de / .haoming.uk / .haomingzu.top。">
<meta property="og:url" content="https://haomingzu.com/">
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
  @media (max-width: 560px) {
    header { padding: 36px 0 30px; }
    header h1 { font-size: 27px; }
    .search-row button { flex: 1 1 100%; }
    .search-row select { flex: 1 1 100%; }
  }
</style>
</head>
<body>
<header>
  <div class="wrap">
    <h1>好名租</h1>
    <div class="domain">haomingzu.com</div>
    <p class="slogan">好记的二级域名，租一年只要一杯奶茶钱</p>
    <span class="badge">3 个出租后缀 · 中文面板 · 合规巡查</span>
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
          <option value=".haoming.uk">.haoming.uk</option>
          <option value=".haomingzu.top">.haomingzu.top</option>
        </select>
        <button id="query" type="button">查询</button>
      </div>
      <div id="result" role="status"></div>
      <p class="hint">支持字母、数字、连字符，3–32 位。查询结果为前端演示，正式开通筹备中；最终以开通时库存为准。</p>
    </div>
  </section>

  <section>
    <h2>价格</h2>
    <div class="grid">
      <div class="price-card">
        <h3>解析版</h3>
        <div class="price">¥9.9<small> / 年</small></div>
        <ul>
          <li>中文面板管理 A / AAAA / CNAME / TXT 记录</li>
          <li>支持 DDNS 动态解析（家庭宽带、NAS）</li>
          <li>适合个人博客、小站、测试环境</li>
          <li>到期提醒，续费同价</li>
        </ul>
      </div>
      <div class="price-card hot">
        <h3>NS版<span class="tag">推荐</span></h3>
        <div class="price">¥19.9<small> / 年</small></div>
        <ul>
          <li>NS 委托，自己用 Cloudflare 等任意 DNS 服务商管理</li>
          <li>可加任意记录类型，不受面板限制</li>
          <li>适合进阶用户、需要完整 DNS 控制权</li>
          <li>到期提醒，续费同价</li>
        </ul>
      </div>
      <div class="price-card">
        <h3>短名 / 精品名</h3>
        <div class="price">¥99–299<small> / 年</small></div>
        <ul>
          <li>3–5 位短名、常用词、双拼等稀缺名字</li>
          <li>解析版与 NS版 均可，按名字定价</li>
          <li>先到先得，租期内独占</li>
          <li>续费同价，不坐地起价</li>
        </ul>
      </div>
    </div>
    <p class="hint">正式开通筹备中，价格为拟定价，开通时以站内公告为准。</p>
  </section>

  <section>
    <h2>想要自己的一级域名？</h2>
    <div class="grid">
      <div class="guide-card">
        <h3>Spaceship</h3>
        <p>Namecheap 旗下新锐注册商，.com 首年常有优惠码，支持支付宝人民币付款，续费价格透明。适合第一次买一级域名的新手。</p>
        <a class="go" href="https://www.spaceship.com/" target="_blank" rel="noopener">去 Spaceship 看看</a>
        <p class="hint">推广链接筹备中，当前为官网链接。</p>
      </div>
      <div class="guide-card">
        <h3>先租后买</h3>
        <p>不确定要不要长期做站？先用 ¥9.9/年的二级域名跑起来，流量和内容稳定了，再升级自己的一级域名也不迟，解析切换几分钟搞定。</p>
        <a class="go" href="https://www.spaceship.com/" target="_blank" rel="noopener">了解一级域名</a>
        <p class="hint">推广链接筹备中，当前为官网链接。</p>
      </div>
    </div>
  </section>

  <section class="compliance">
    <h2>合规使用说明</h2>
    <p>好名租仅提供二级域名解析服务，不提供 ICP 备案服务，解析指向的服务器须位于中国大陆以外。租用即视为同意以下规则：</p>
    <ul>
      <li><strong>禁止用途：</strong>赌博、色情、诈骗、钓鱼仿冒、侵犯知识产权、垃圾信息（Spam）及其他违反法律法规的用途。</li>
      <li><strong>检测机制：</strong>本站实行自动巡查 + 人工审核，包括保留/品牌词拦截、内容关键词巡查与威胁情报比对。</li>
      <li><strong>违规处理：</strong>疑似违规先警告并限期整改；逾期未改或重复违规，封号、删除解析且不退款。</li>
      <li><strong>严重违法：</strong>钓鱼诈骗、赌博等严重违法用途，一经确认立即停解析，再行通知，并保留证据配合有关部门。</li>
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
      <p>只想把域名指向服务器或做 DDNS，选解析版 ¥9.9/年，用中文面板点几下就行；想自己用 Cloudflare 等 DNS 服务商管理全部记录，选 NS版 ¥19.9/年。</p>
    </details>
    <details>
      <summary>能用来备案吗？</summary>
      <p>不能。二级域名无法单独 ICP 备案，本服务仅适用于解析到中国大陆以外服务器的站点。需要备案请购买自己的一级域名并走正规备案流程。</p>
    </details>
    <details>
      <summary>到期了会怎么样？</summary>
      <p>到期前会发提醒。过期未续费将暂停解析，保留期内续费可恢复；长期未续费的名字会释放回池中重新出租。</p>
    </details>
    <details>
      <summary>什么时候正式开通？</summary>
      <p>正式开通筹备中，当前页面查询为演示。有意向可先邮件 admin@haomingzu.com 预留名字，开通时优先通知。</p>
    </details>
  </section>
</main>

<footer>
  <div class="wrap">
    <p>好名租 haomingzu.com · 二级域名出租与域名导购</p>
    <p>联系与投诉：<a href="mailto:admin@haomingzu.com">admin@haomingzu.com</a></p>
    <p>爱发电：<a href="https://afdian.com/a/haomingzu">afdian.com/a/haomingzu</a></p>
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
  var TAKEN_DEMO = ["myblog", "xiaoming", "test123", "hello", "home", "nas"];

  var input = document.getElementById("name");
  var suffix = document.getElementById("suffix");
  var result = document.getElementById("result");
  var button = document.getElementById("query");

  function show(kind, text) {
    result.className = kind;
    result.textContent = text;
  }

  function query() {
    var name = input.value.trim().toLowerCase();
    var full = name + suffix.value;
    if (!name) {
      show("bad", "请先输入想要的名字。");
      return;
    }
    if (!/^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(name)) {
      show("bad", "格式不对：需 3–32 位，只用小写字母、数字、连字符，且不能以连字符开头或结尾。");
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
    if (TAKEN_DEMO.indexOf(name) !== -1) {
      show("warn", "「" + full + "」演示结果：已被占用，换个名字试试。（正式开通筹备中）");
      return;
    }
    if (name.length <= 5) {
      show("warn", "「" + full + "」演示结果：可以注册。这是短名/精品名，价格 ¥99–299/年。正式开通筹备中，可邮件 admin@haomingzu.com 预留。");
      return;
    }
    show("ok", "「" + full + "」演示结果：可以注册。解析版 ¥9.9/年，NS版 ¥19.9/年。正式开通筹备中，可邮件 admin@haomingzu.com 预留。");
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
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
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
