// 首页「课程实践成果」总览模块
(function () {
  function build() {
    var p = location.pathname;
    if (p !== '/' && p !== '/index.html') return;
    var host = document.getElementById('recent-posts');
    if (!host || document.getElementById('labor-overview')) return;

    var wrap = document.createElement('div');
    wrap.id = 'labor-overview';
    wrap.className = 'labor-overview';
    wrap.innerHTML = [
      '<div class="lab-head">',
      '  <span class="lab-kicker">劳动教育 · 课程实践成果</span>',
      '  <h2 class="lab-title">劳动 · 工具 · 技术</h2>',
      '  <p class="lab-sub">三个阶段的学习记录：先从影像里认识劳动，再用工具处理真实数据，最后把成果沉淀成这个博客。</p>',
      '</div>',
      '<div class="lab-grid">',
      '  <a class="lab-card" href="/2026/12/23/奇迹·笨小孩观影记录/">',
      '    <span class="lab-tag">观影纪实 01</span>',
      '    <strong>劳动价值与社会责任</strong>',
      '    <p>拆机、质检、排产：三类劳动如何撑起一条产线，自动化又替代不了什么。</p>',
      '    <span class="lab-btn">进入文章 →</span>',
      '  </a>',
      '  <a class="lab-card" href="/2026/12/23/乐业中国第二季观影记录/">',
      '    <span class="lab-tag">观影纪实 02</span>',
      '    <strong>劳动精神与时代发展</strong>',
      '    <p>陪诊员、试飞员、康复师：流程能缩短距离，但有些劳动必须有人在身边。</p>',
      '    <span class="lab-btn">进入文章 →</span>',
      '  </a>',
      '  <a class="lab-card" href="/2026/12/23/Python数据清洗实践记录/">',
      '    <span class="lab-tag">技术实践</span>',
      '    <strong>Python 数据清洗</strong>',
      '    <p>96,398 行脏数据到 64,029 行可用数据：清洗流程、前后对比与实践反思。</p>',
      '    <span class="lab-btn">查看实践 →</span>',
      '  </a>',
      '</div>'
    ].join('');
    host.parentNode.insertBefore(wrap, host);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
  // Butterfly 的 pjax 局部刷新
  document.addEventListener('pjax:complete', build);
})();
