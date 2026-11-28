'use strict';

const CN_TO_EN = {
  '首页': 'Home',
  '关于我们': 'About Us',
  '产品服务': 'Services',
  '新闻动态': 'News',
  '技术栈': 'Tech Stack',
  '技术咨询': 'Get a Quote',
  '公司介绍': 'Company Profile',
  '组织架构': 'Organisation',
  '发展历程': 'History',
  '加入我们': 'Careers',
  '联系我们': 'Contact',
  '全部产品与方案': 'All Products',
  '企业知识库与问答': 'Knowledge Base & Q&A',
  '工业视觉与设备数据': 'Industrial Vision',
  'SaaS 与 GEO 方案': 'SaaS & GEO',
  '快速导航': 'Quick Links',
  '服务支持': 'Support',
  '站点信息': 'Site Info',
  '归档': 'Archives',
  '网站地图 XML': 'Sitemap XML',
  'RSS 订阅': 'RSS Feed',
  '新乡洹拓科技': 'Huantuo Technology',
  '新乡洹拓科技有限公司': 'Xinxiang Huantuo Technology Co., Ltd.',
  'AI 大模型研发 · 工业智能 · SaaS 与云服务': 'AI large-model R&D · Industrial intelligence · SaaS and cloud services',
  '新乡洹拓科技有限公司：AI 大模型研发、工业 AI 应用、软件开发、云服务与 SaaS 运营、GEO 优化。': 'Xinxiang Huantuo Technology Co., Ltd.: large-model application R&D, industrial AI, software development, cloud and SaaS operations, and GEO optimisation.',
  '河南省新乡市辉县市金城百货四楼': '4F, Jincheng Department Store, Huixian, Xinxiang, Henan, China',
  '工作日 9:00 - 18:00': 'Mon–Fri 9:00–18:00 (UTC+8)',
  '阅读全文': 'Read more',
  '查看全部': 'View all',
  '分类': 'Categories',
  '标签': 'Tags',
  '上一篇': 'Previous',
  '下一篇': 'Next',
  '上一页': 'Previous',
  '下一页': 'Next',
  '暂无内容': 'No posts yet',
  '跳转到主要内容': 'Skip to main content',
  '切换暗色模式': 'Toggle dark mode',
  '切换亮色模式': 'Toggle light mode',
  '返回顶部': 'Back to top',
  '发布于': 'Posted on',
  '版权所有': 'Copyright',
  '地址': 'Address',
  '电话': 'Phone',
  '邮箱': 'Email',
  '服务时间': 'Working hours',
  '微信': 'WeChat',
  '您的姓名': 'Your name',
  '您的邮箱': 'Your email',
  '请描述您的需求': 'Describe your needs',
  '发送': 'Send',
  '目录': 'Table of contents',
  '最新文章': 'Latest posts',
  '菜单': 'Menu',
  '关闭菜单': 'Close menu',
  '快速通道': 'Quick Links',
  '从需求到交付，一键直达': 'From requirements to delivery',
  '大模型应用': 'Large-model applications',
  '工业 AI': 'Industrial AI',
  'GEO 优化': 'GEO optimisation',
  '核心业务': 'Core Capabilities',
  '从模型到系统，从上线到运营': 'From models to systems, from launch to operations',
  'AI 大模型研发': 'Large-model AI R&D',
  'AI 工业应用': 'Industrial AI',
  '软件开发': 'Software development',
  '云服务': 'Cloud services',
  'SaaS 产品与运营': 'SaaS products and operations',
  'GEO 生成式引擎优化': 'Generative engine optimisation',
  '产品与方案': 'Products & Solutions',
  '按企业实际场景组合交付': 'Solutions built around real business scenarios',
  '企业知识库与智能问答': 'Enterprise knowledge base and Q&A',
  '工业视觉与设备数据平台': 'Industrial vision and equipment data platform',
  'SaaS 系统与 GEO 优化': 'SaaS systems and GEO optimisation',
  '大模型': 'Large models',
  '视觉': 'Vision',
  '数据': 'Data',
  '技术与行业动态': 'Technology & Industry',
  '我们对 AI 工程化落地的观察': 'Our observations on practical AI delivery',
  '把 AI 从演示做成生产力': 'Turn AI demonstrations into productivity',
  '了解更多': 'Learn more',
  '有一个想用 AI 解决的业务问题？': 'Have a business problem for AI to solve?',
  '说清场景和数据现状，我们给可落地的方案与报价': 'Tell us the scenario and data readiness; we will propose a practical solution and quotation',
  '欢迎来电或预约面谈': 'Call us or book a meeting',
  '让大模型': 'Put large models',
  '真正落到产线上': 'into real production',
  '核心能力': 'Core capabilities',
  '一家做 AI 工程化落地的公司': 'An AI engineering and delivery company',
  '创始人': 'Founder',
  '洹拓科技创始人': 'Founder, Huantuo Technology',
  '我们是这样组织的': 'How we are organised',
  '不看口号，看能交付的结构': 'A structure built for delivery',
  '业务方向': 'Capabilities',
  '产品主线': 'Product lines',
  '交付阶段': 'Delivery stages',
  '条链路全程对接': 'End-to-end delivery',
  '能力矩阵': 'Capability matrix',
  '六个方向可以单独切入，也可以串成一个项目': 'Six capabilities, available separately or as one project',
  '技术栈': 'Technology stack',
  '按场景选型，不为了用新技术而用': 'Technology chosen for the scenario',
  '模型与推理': 'Models and inference',
  '数据与检索': 'Data and retrieval',
  '工程与部署': 'Engineering and deployment',
  '应用与终端': 'Applications and interfaces',
  '一个项目怎么走完': 'How a project runs',
  '四个阶段，每个阶段都有能拿在手里的产出物': 'Four stages, each with a tangible deliverable',
  '需求诊断': 'Requirements diagnosis',
  '先判断该不该做': 'Decide whether to build',
  '方案设计': 'Solution design',
  '技术选型与边界': 'Technology choices and scope',
  '开发部署': 'Build and deploy',
  '跑在真实环境里': 'Running in your environment',
  '运营迭代': 'Operations and iteration',
  '让数据回流': 'Put data back to work',
  '能落地的场景类型': 'Where AI can be put to work',
  '下面是我们判断 AI 能真正产生价值的地方，不是客户名单': 'Scenarios where AI can create practical value',
  '离散制造与质检': 'Discrete manufacturing and quality inspection',
  '能源与设备运维': 'Energy and equipment operations',
  '商贸零售与门店': 'Retail and stores',
  '公共机构与教育': 'Public services and education',
  '合作方式': 'Engagement models',
  '按事情的性质选，不套同一种合同': 'Choose the model that fits the work',
  '项目制交付': 'Project delivery',
  '长期研发与运维': 'Ongoing development and operations',
  '联合运营': 'Joint operations',
  '常见问题': 'Frequently asked questions',
  '谈之前客户最常问的几件事': 'Questions clients ask before we start',
  '团队与协作': 'Team and collaboration',
  '本地直营，不分包、不转手': 'A local direct-delivery team',
  '需求与方案': 'Requirements and solutions',
  '算法与数据': 'Algorithms and data',
  '运营与支持': 'Operations and support',
  '协作方式': 'How we work together',
  '我们的取舍': 'What we choose not to do',
  '找我们聊': 'Talk to us',
  '怎么开始': 'How to start',
  '三条主线，一套交付': 'Three product lines, one delivery approach',
  '自研产品': 'Our products',
  '我们具体交付什么': 'What we deliver',
  '模型与推理服务': 'Model and inference services',
  '知识库与检索链路': 'Knowledge base and retrieval pipeline',
  '工业检测工位': 'Industrial inspection stations',
  '业务系统与后台': 'Business systems and admin consoles',
  '云环境与运维': 'Cloud environments and operations',
  'GEO 内容与可见性': 'GEO content and visibility',
  '详细方案说明': 'Detailed solution notes',
  '五个环节分别解决什么': 'What the five stages solve',
  '实体一致性': 'Entity consistency',
  '内容结构化': 'Structured content',
  '抓取可达性': 'Crawl accessibility',
  '信源布局': 'Source placement',
  '持续监测': 'Continuous monitoring',
  '谁来用': 'Who uses it',
  '看哪三个数': 'The three metrics to watch',
  '和我们的 GEO 服务什么关系': 'How it relates to our GEO service',
  '一条主流程': 'One main workflow',
  '发布': 'Publish',
  '逛广场': 'Browse',
  '报名': 'Sign up',
  '同意并绑定': 'Agree and connect',
  '私信与举报': 'Messages and reports',
  '搭子分类': 'Categories',
  '常见场景': 'Common scenarios',
  '浏览方式': 'Ways to browse',
  '安全与合规做到哪一步': 'Safety and compliance',
  '怎么做出来的': 'How it was built',
  '可核对的节点': 'Verifiable milestones',
  '能力是怎么长出来的': 'How the capability developed',
  '我们不在这一页写什么': 'What this page leaves out',
  '从投简历到定岗': 'From application to offer',
  '这边的工作方式': 'How we work here',
  '怎么投': 'How to apply',
  '六个业务方向分别由谁主责': 'Who owns each capability',
  '三件事在图之外，靠机制保证': 'Three things ensured by process',
  '我们没有的设置': 'Roles we deliberately do not have',
  '方案评审': 'Solution review',
  '效果验收': 'Quality acceptance',
  '故障响应': 'Incident response',
  '不设的岗位': 'Roles not on the chart',
  '为什么': 'Why',
  '落到这里，通常只有四种成因': 'Four usual reasons you ended up here',
  '接着去哪儿': 'Where to go next',
  '或者直接让 AI 帮你找': 'Or ask an AI assistant to find it'
};

const EN_TO_CN = Object.entries(CN_TO_EN).reduce(function (map, pair) {
  map[pair[1]] = pair[0];
  return map;
}, {});

EN_TO_CN.Contact = '联系我们';
EN_TO_CN['Contact Us'] = '联系我们';
EN_TO_CN['About Us'] = '关于我们';
EN_TO_CN.Home = '首页';
EN_TO_CN.Services = '产品服务';
EN_TO_CN.News = '新闻动态';
EN_TO_CN['Tech Stack'] = '技术栈';
EN_TO_CN['Get a Quote'] = '技术咨询';
EN_TO_CN['Company Profile'] = '公司介绍';
EN_TO_CN.Organisation = '组织架构';
EN_TO_CN.History = '发展历程';
EN_TO_CN.Careers = '加入我们';
EN_TO_CN['All Products'] = '全部产品与方案';
EN_TO_CN['Knowledge Base & Q&A'] = '企业知识库与问答';
EN_TO_CN['Industrial Vision'] = '工业视觉与设备数据';
EN_TO_CN['SaaS & GEO'] = 'SaaS 与 GEO 方案';
EN_TO_CN['Quick Links'] = '快速导航';
EN_TO_CN.Support = '服务支持';
EN_TO_CN['Site Info'] = '站点信息';
EN_TO_CN.Archives = '归档';
EN_TO_CN['Sitemap XML'] = '网站地图 XML';
EN_TO_CN['RSS Feed'] = 'RSS 订阅';
EN_TO_CN['Huantuo Technology'] = '新乡洹拓科技';
EN_TO_CN['Xinxiang Huantuo Technology Co., Ltd.'] = '新乡洹拓科技有限公司';
EN_TO_CN['Read more'] = '阅读全文';
EN_TO_CN['View all'] = '查看全部';
EN_TO_CN.Categories = '分类';
EN_TO_CN.Tags = '标签';
EN_TO_CN.Previous = '上一篇';
EN_TO_CN.Next = '下一篇';
EN_TO_CN['No posts yet'] = '暂无内容';
EN_TO_CN['Skip to main content'] = '跳转到主要内容';
EN_TO_CN['Toggle dark mode'] = '切换暗色模式';
EN_TO_CN['Toggle light mode'] = '切换亮色模式';
EN_TO_CN['Back to top'] = '返回顶部';
EN_TO_CN['Posted on'] = '发布于';
EN_TO_CN.Address = '地址';
EN_TO_CN.Phone = '电话';
EN_TO_CN.Email = '邮箱';
EN_TO_CN['Working hours'] = '服务时间';
EN_TO_CN.WeChat = '微信';
EN_TO_CN['Your name'] = '您的姓名';
EN_TO_CN['Your email'] = '您的邮箱';
EN_TO_CN['Describe your needs'] = '请描述您的需求';
EN_TO_CN.Send = '发送';
EN_TO_CN['Table of contents'] = '目录';
EN_TO_CN['Latest posts'] = '最新文章';
EN_TO_CN.Menu = '菜单';
EN_TO_CN['Close menu'] = '关闭菜单';
EN_TO_CN['Core Capabilities'] = '核心业务';
EN_TO_CN['Products & Solutions'] = '产品与方案';
EN_TO_CN['Technology stack'] = '技术栈';
EN_TO_CN.Founder = '创始人';
EN_TO_CN['Founder, Huantuo Technology'] = '洹拓科技创始人';

const ATTR_CN_TO_EN = {
  '主导航': 'main navigation',
  '菜单': 'menu',
  '关闭菜单': 'Close menu',
  '切换暗色模式': 'Toggle dark mode',
  '切换亮色模式': 'Toggle light mode',
  '返回顶部': 'Back to top',
  '跳转到主要内容': 'Skip to main content',
  '电话咨询 400-829-9957': 'Call 400-829-9957',
  '公司地址：辉县市金城百货四楼': 'Company address: Huixian, Xinxiang, Henan',
  '技术咨询与合作洽谈': 'Enquiries and partnership',
  '产品与方案': 'Products & Solutions',
  '关于我们': 'About Us',
  '文章列表分页': 'Article pagination',
  'pagination': 'pagination',
  '两名工程师在机房机柜前做光纤布线与设备调试': 'Two engineers wiring fibre and testing equipment in a server room',
  '洹拓科技创始人张素豪': 'Zhang Suhao, founder of Huantuo Technology',
  '新乡洹拓科技': 'Huantuo Technology',
  '新乡洹拓科技有限公司': 'Xinxiang Huantuo Technology Co., Ltd.'
};

const ATTR_EN_TO_CN = Object.entries(ATTR_CN_TO_EN).reduce(function (map, pair) {
  map[pair[1]] = pair[0];
  return map;
}, {});

ATTR_EN_TO_CN['main navigation'] = '主导航';
ATTR_EN_TO_CN.menu = '菜单';
ATTR_EN_TO_CN['Article pagination'] = '文章列表分页';
ATTR_EN_TO_CN['Zhang Suhao, founder of Huantuo Technology'] = '洹拓科技创始人张素豪';

const UI_SELECTOR = [
  '.site-header',
  '.site-footer',
  '.skip-link',
  '.page-hero',
  '.ht-subnav',
  '.section-head',
  'main h1',
  '.btn',
  '.section-more',
  '.post-nav',
  '.pagination',
  '.contact-form',
  '.contact__info',
  '.ht-stat',
  '.ht-stack__group > h3',
  '.ht-step__head',
  '.ht-step__out',
  '.ht-scene h3',
  '.ht-mode h3',
  '.service-card h3',
  '.product-card h3',
  '.product-card__tags',
  '.post-card__more',
  '.post-card__meta',
  '.ht-news__more',
  '.ht-news__pager-info',
  '.empty-tip',
  '.hero__badge',
  '.hero__title',
  '.hero__actions',
  '.hero__media',
  '.quicklinks',
  '.cta-band',
  '.about-contact',
  '.ht-founder__role',
  '.ht-founder .ht-kicker',
  '.ht-founder__portrait img',
  '.ht-org__node > b',
  '.ht-org__node > span',
  '.ht-mode__go'
].join(',');

const COPYRIGHT_CN = '© 2026 新乡洹拓科技有限公司 · 保留所有权利';
const COPYRIGHT_EN = '© 2026 Xinxiang Huantuo Technology Co., Ltd. All rights reserved';
const originals = new WeakMap();
const translatedNodes = new WeakSet();
const attrOriginals = new WeakMap();

function translateText(text, lang) {
  if (lang === 'en') {
    if (CN_TO_EN[text]) return CN_TO_EN[text];
    let match = text.match(/^第\s*(\d+)\s*\/\s*(\d+)\s*页\s*·\s*每页\s*(\d+)\s*篇\s*·\s*共\s*(\d+)\s*篇$/);
    if (match) return 'Page ' + match[1] + ' of ' + match[2] + ' · ' + match[3] + ' per page · ' + match[4] + ' posts';
    match = text.match(/^第\s*(\d+)\s*页$/);
    if (match) return 'Page ' + match[1];
    match = text.match(/^全部文章列表\s*·\s*共\s*(\d+)\s*篇$/);
    if (match) return 'All articles · ' + match[1] + ' posts';
    match = text.match(/^发布于\s+(.+)$/);
    if (match) return 'Posted on ' + match[1];
    match = text.match(/^分类\s*·\s*(.+)$/);
    if (match) return 'Categories · ' + match[1];
    match = text.match(/^标签\s*·\s*(.+)$/);
    if (match) return 'Tags · ' + match[1];
    return text.split(COPYRIGHT_CN).join(COPYRIGHT_EN).replace(/豫ICP备2025140588号/g, '豫ICP备2025140588号 (ICP filing)');
  }

  if (EN_TO_CN[text]) return EN_TO_CN[text];
  let match = text.match(/^Page\s+(\d+)\s+of\s+(\d+)\s*·\s*(\d+)\s+per page\s*·\s*(\d+)\s+posts$/i);
  if (match) return '第 ' + match[1] + ' / ' + match[2] + ' 页 · 每页 ' + match[3] + ' 篇 · 共 ' + match[4] + ' 篇';
  match = text.match(/^Page\s+(\d+)$/i);
  if (match) return '第 ' + match[1] + ' 页';
  match = text.match(/^All articles\s*·\s*(\d+)\s+posts$/i);
  if (match) return '全部文章列表 · 共 ' + match[1] + ' 篇';
  match = text.match(/^Posted on\s+(.+)$/i);
  if (match) return '发布于 ' + match[1];
  match = text.match(/^Categories\s*·\s*(.+)$/i);
  if (match) return '分类 · ' + match[1];
  match = text.match(/^Tags\s*·\s*(.+)$/i);
  if (match) return '标签 · ' + match[1];
  return text.split(COPYRIGHT_EN).join(COPYRIGHT_CN).replace(/豫ICP备2025140588号 \(ICP filing\)/g, '豫ICP备2025140588号');
}

function applyLanguage(lang) {
  const roots = Array.from(document.querySelectorAll(UI_SELECTOR));
  const seen = new WeakSet();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement && node.parentElement.closest(UI_SELECTOR)) nodes.push(node);
  }

  nodes.forEach(function (textNode) {
    if (seen.has(textNode)) return;
    seen.add(textNode);
    const raw = textNode.nodeValue || '';
    const key = raw.trim();
    if (!key) return;
    if (!originals.has(textNode)) originals.set(textNode, raw);
    const translated = translateText(key, lang);
    if (translated !== key) {
      textNode.nodeValue = raw.replace(key, translated);
      translatedNodes.add(textNode);
      if (textNode.parentElement) textNode.parentElement.setAttribute('lang', lang);
    } else if (translatedNodes.has(textNode)) {
      textNode.nodeValue = originals.get(textNode);
      if (textNode.parentElement) textNode.parentElement.setAttribute('lang', lang);
    }
  });

  roots.forEach(function (root) {
    ['aria-label', 'title', 'placeholder', 'alt'].forEach(function (attr) {
      if (!root.hasAttribute(attr)) return;
      const value = root.getAttribute(attr);
      const key = value.trim();
      if (!attrOriginals.has(root)) attrOriginals.set(root, {});
      const saved = attrOriginals.get(root);
      if (!saved[attr]) saved[attr] = value;
      const translated = lang === 'en' ? ATTR_CN_TO_EN[key] : ATTR_EN_TO_CN[key];
      if (translated) {
        root.setAttribute(attr, translated);
        root.setAttribute('lang', lang);
      } else if (saved[attr] !== value) {
        root.setAttribute(attr, saved[attr]);
      }
    });
  });

  document.querySelectorAll('[data-ui-lang-toggle]').forEach(function (button) {
    const isEn = lang === 'en';
    const label = isEn ? '切换到中文界面' : 'Switch interface to English';
    button.textContent = isEn ? '中文' : 'EN';
    button.setAttribute('title', label);
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(isEn));
    button.setAttribute('lang', isEn ? 'zh-CN' : 'en');
  });
  document.documentElement.setAttribute('data-ui-lang', lang);
}

const storedLang = (function () {
  try { return localStorage.getItem('ht-ui-lang'); } catch (error) { return null; }
})();
const isEnglishRoute = /(^|\/)en(?:\/|$)/.test(window.location.pathname);
let currentLang = storedLang === 'en' || storedLang === 'zh-CN' ? storedLang : (isEnglishRoute ? 'en' : 'zh-CN');

applyLanguage(currentLang);

document.querySelectorAll('[data-ui-lang-toggle]').forEach(function (button) {
  button.addEventListener('click', function () {
    currentLang = currentLang === 'en' ? 'zh-CN' : 'en';
    try { localStorage.setItem('ht-ui-lang', currentLang); } catch (error) {}
    applyLanguage(currentLang);
  });
});
