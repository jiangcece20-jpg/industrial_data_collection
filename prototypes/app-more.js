/* ===== 订阅预警页 ===== */
let subRendered = false;
function renderSubscribePage() {
  if (subRendered) return; subRendered = true;
  const subs = [
    {name:'螺纹钢价格监控',condition:'涨跌幅 > 5%',status:'监控中',alerts:3,lastAlert:'10分钟前'},
    {name:'华鑫化工经营风险',condition:'新增司法/处罚',status:'监控中',alerts:1,lastAlert:'1小时前'},
    {name:'甲醇库存预警',condition:'库存环比变动 > 10%',status:'监控中',alerts:2,lastAlert:'3小时前'},
    {name:'化工招标信息',condition:'关键词匹配',status:'已暂停',alerts:0,lastAlert:'-'}
  ];

  let html = `<div style="display:flex;gap:10px;padding:12px 16px">
    ${[{n:'活跃订阅',v:'3',c:'var(--primary)'},{n:'今日预警',v:'6',c:'var(--danger)'},{n:'本周预警',v:'18',c:'var(--warning)'}].map(s=>
      `<div style="flex:1;background:#fff;border-radius:10px;padding:12px;text-align:center;box-shadow:var(--shadow)">
        <div style="font-size:22px;font-weight:700;color:${s.c}">${s.v}</div>
        <div style="font-size:11px;color:var(--gray-400);margin-top:2px">${s.n}</div></div>`
    ).join('')}</div>`;

  html += `<div class="section-title">我的订阅</div>`;
  html += subs.map(s=>
    `<div class="card" style="cursor:pointer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div><div style="font-size:14px;font-weight:600">${s.name}</div>
          <div style="font-size:12px;color:var(--gray-500);margin-top:4px">触发条件：${s.condition}</div></div>
        <span class="tag ${s.status==='监控中'?'tag-green':'tag-orange'}">${s.status}</span></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:8px;border-top:1px solid var(--gray-100)">
        <span style="font-size:11px;color:var(--gray-400)">累计预警 ${s.alerts} 次 · 最近：${s.lastAlert}</span>
        <svg width="16" height="16" fill="none" stroke="var(--gray-300)" stroke-width="2"><path d="M6 12l4-4-4-4"/></svg></div></div>`
  ).join('');

  // 最近预警
  html += `<div class="section-title">最近预警</div>`;
  const recentAlerts = [
    {title:'螺纹钢价格上涨 6.2%',time:'2025-04-18 09:30',level:'danger',
     analysis:'华东地区螺纹钢现货价格突破4,200元/吨，主要受基建需求回暖和库存持续下降影响。建议关注后续钢厂复产节奏。',
     action:'查看详细价格走势'},
    {title:'华鑫化工新增被执行人信息',time:'2025-04-18 08:15',level:'warning',
     analysis:'新增一条被执行人信息，执行标的52万元。该企业近半年司法风险有上升趋势，建议评估合作风险。',
     action:'查看企业风控详情'},
    {title:'甲醇港口库存环比下降12.3%',time:'2025-04-17 18:00',level:'info',
     analysis:'华东港口甲醇库存降至近3个月低位，主要受上游检修和下游需求回升影响。短期价格有上行压力。',
     action:'查看库存趋势'}
  ];
  html += recentAlerts.map(a=>
    `<div class="card" style="border-left:3px solid ${a.level==='danger'?'var(--danger)':a.level==='warning'?'var(--warning)':'var(--primary)'}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div style="font-size:14px;font-weight:600">${a.title}</div>
        <span style="font-size:10px;color:var(--gray-400);white-space:nowrap">${a.time}</span></div>
      <div style="margin-top:8px;background:var(--gray-50);border-radius:8px;padding:10px">
        <div style="display:flex;align-items:center;gap:4px;margin-bottom:4px">
          <svg width="14" height="14" fill="var(--primary)"><path d="M7 0L8.5 4.5 13 5.2 9.5 8.2 10.4 13 7 11 3.6 13 4.5 8.2 1 5.2 5.5 4.5z"/></svg>
          <span style="font-size:11px;font-weight:600;color:var(--primary)">AI 影响分析</span></div>
        <p style="font-size:12px;color:var(--gray-600);line-height:1.5">${a.analysis}</p></div>
      <div style="margin-top:8px;text-align:right">
        <span style="font-size:12px;color:var(--primary);font-weight:500;cursor:pointer">${a.action} →</span></div></div>`
  ).join('');
  html += `<div style="height:20px"></div>`;

  document.getElementById('subscribeContent').innerHTML = html;
}

/* ===== 我的页面 ===== */
let mineRendered = false;
function renderMinePage() {
  if (mineRendered) return; mineRendered = true;
  let html = `<div style="background:linear-gradient(135deg,#2563EB,#7C3AED);padding:44px 16px 24px;border-radius:0 0 24px 24px">
    <div style="display:flex;align-items:center;gap:14px">
      <div style="width:60px;height:60px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:24px;color:#fff;font-weight:700">张</div>
      <div><div style="color:#fff;font-size:18px;font-weight:700">张经理</div>
        <div style="color:rgba(255,255,255,.7);font-size:12px;margin-top:2px">万联易达 · 销售部</div>
        <div style="display:flex;gap:4px;margin-top:4px"><span style="background:rgba(255,255,255,.15);color:#fff;font-size:10px;padding:2px 6px;border-radius:4px">内部员工</span><span style="background:rgba(255,255,255,.15);color:#fff;font-size:10px;padding:2px 6px;border-radius:4px">已认证</span></div></div></div>
    <div style="display:flex;gap:10px;margin-top:16px">
      ${[{n:'浏览记录',v:'156'},{n:'收藏数据',v:'23'},{n:'我的订单',v:'8'},{n:'我的订阅',v:'3'}].map(s=>
        `<div style="flex:1;text-align:center"><div style="color:#fff;font-size:18px;font-weight:700">${s.v}</div><div style="color:rgba(255,255,255,.6);font-size:10px;margin-top:2px">${s.n}</div></div>`
      ).join('')}</div></div>`;

  // 功能菜单
  const menus = [
    {group:'数据服务',items:[
      {icon:'📋',label:'我的订单',badge:'2'},
      {icon:'🛒',label:'购物车',badge:'3',action:"showPage('page-cart')"},
      {icon:'⭐',label:'收藏夹',badge:''},
      {icon:'🔔',label:'订阅管理',badge:'',action:"showPage('page-subscribe')"}
    ]},
    {group:'工具',items:[
      {icon:'📊',label:'浏览历史',badge:''},
      {icon:'📥',label:'下载管理',badge:''},
      {icon:'📄',label:'销售方案',badge:''},
      {icon:'🏢',label:'客户档案',badge:''}
    ]},
    {group:'设置',items:[
      {icon:'👤',label:'个人信息',badge:''},
      {icon:'🏢',label:'企业认证',badge:''},
      {icon:'⚙️',label:'偏好设置',badge:''},
      {icon:'❓',label:'帮助与反馈',badge:''}
    ]}
  ];

  menus.forEach(g => {
    html += `<div class="section-title">${g.group}</div>
      <div class="card" style="padding:0;overflow:hidden">
        ${g.items.map((it,i)=>
          `<div onclick="${it.action||''}" style="display:flex;align-items:center;padding:14px 16px;cursor:pointer;${i<g.items.length-1?'border-bottom:1px solid var(--gray-100)':''}">
            <span style="font-size:18px;margin-right:12px">${it.icon}</span>
            <span style="flex:1;font-size:14px">${it.label}</span>
            ${it.badge?`<span style="background:var(--danger);color:#fff;font-size:10px;min-width:18px;height:18px;border-radius:9px;display:flex;align-items:center;justify-content:center;padding:0 5px;margin-right:8px">${it.badge}</span>`:''}
            <svg width="16" height="16" fill="none" stroke="var(--gray-300)" stroke-width="2"><path d="M6 12l4-4-4-4"/></svg></div>`
        ).join('')}</div>`;
  });
  html += `<div style="padding:16px"><button class="btn btn-block" style="background:var(--gray-100);color:var(--gray-500)">退出登录</button></div>`;
  html += `<div style="height:20px"></div>`;

  document.getElementById('mineContent').innerHTML = html;
}

/* ===== 购物车页 ===== */
function renderCartPage() {
  const cartItems = datasets.slice(0,3);
  let total = 0;
  let html = cartItems.map(d => {
    const p = parseInt(d.price.replace(/[^0-9]/g,''));
    total += p;
    return `<div class="card" style="display:flex;gap:12px;align-items:flex-start">
      <input type="checkbox" checked style="margin-top:4px;width:18px;height:18px;accent-color:var(--primary)">
      <div style="flex:1" onclick="showDetail(${d.id})">
        <div style="font-size:14px;font-weight:600">${d.name}</div>
        <div style="display:flex;gap:4px;margin-top:4px"><span class="tag ${d.sourceTag}" style="font-size:10px">${d.source}</span></div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
          <span style="font-size:11px;color:var(--gray-400)">${d.update} · ${d.coverage}</span>
          <span style="font-size:14px;font-weight:600;color:var(--primary)">${d.price}</span></div></div></div>`;
  }).join('');

  // AI 套餐推荐
  html += `<div class="card" style="background:linear-gradient(135deg,#EEF2FF,#E0E7FF)">
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
      <svg width="16" height="16" fill="var(--primary)"><path d="M8 0L9.8 4.2 14 4.9 11 7.8 11.7 12 8 10 4.3 12 5 7.8 2 4.9 6.2 4.2z"/></svg>
      <span style="font-size:12px;font-weight:600;color:var(--primary)">AI 套餐推荐</span></div>
    <p style="font-size:12px;color:var(--gray-600);line-height:1.5">当前已选数据组合购买可享 <b style="color:var(--primary)">9折优惠</b>，建议搭配「化工行业招投标信息」获得更完整的市场洞察。</p></div>`;

  // 底部结算栏
  const discounted = Math.round(total * 0.9);
  html += `<div style="position:sticky;bottom:0;background:#fff;padding:12px 16px;border-top:1px solid var(--gray-200)">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <span style="font-size:13px;color:var(--gray-500)">已选 ${cartItems.length} 项</span>
      <div><span style="font-size:12px;color:var(--gray-400);text-decoration:line-through">¥${total.toLocaleString()}</span>
        <span style="font-size:18px;font-weight:700;color:var(--primary);margin-left:6px">¥${discounted.toLocaleString()}</span><span style="font-size:11px;color:var(--gray-400)">/年</span></div></div>
    <button class="btn btn-primary btn-block" onclick="alert('提交订单成功！（原型演示）')">提交订单</button></div>`;

  document.getElementById('cartContent').innerHTML = html;
}

/* ===== 随手采页面 ===== */
function showQuickCollect() {
  let html = '';

  // 快速录入表单
  html += `<div style="padding:12px 16px">
    <div style="background:linear-gradient(135deg,#7C3AED,#6D28D9);border-radius:12px;padding:14px;margin-bottom:16px">
      <div style="color:#fff;font-size:15px;font-weight:600;margin-bottom:4px">随手采价格</div>
      <div style="color:rgba(255,255,255,.7);font-size:12px">在任何场景发现商品价格，随手记录</div></div>

    <!-- 拍照区域 -->
    <div style="background:#fff;border-radius:12px;padding:16px;box-shadow:var(--shadow);margin-bottom:12px;text-align:center;cursor:pointer" onclick="alert('调起相机拍照（原型演示）')">
      <div style="border:2px dashed var(--gray-300);border-radius:12px;padding:24px">
        <div style="font-size:36px;margin-bottom:8px">📷</div>
        <div style="font-size:14px;font-weight:500;color:var(--gray-600)">拍照识别价格</div>
        <div style="font-size:11px;color:var(--gray-400);margin-top:4px">拍摄价格标签/报价单，AI 自动识别</div></div></div>

    <div style="text-align:center;color:var(--gray-400);font-size:12px;margin:8px 0">或手动填写</div>

    <!-- 手动录入表单 -->
    <div style="background:#fff;border-radius:12px;padding:16px;box-shadow:var(--shadow)">
      <div style="margin-bottom:12px">
        <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">商品名称 *</div>
        <input type="text" placeholder="如：螺纹钢 HRB400 Φ20" style="width:100%;border:1px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;outline:none;box-sizing:border-box"></div>
      <div style="display:flex;gap:10px;margin-bottom:12px">
        <div style="flex:1"><div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">价格 *</div>
          <input type="number" placeholder="4200" style="width:100%;border:1px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;outline:none;box-sizing:border-box"></div>
        <div style="flex:1"><div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">单位</div>
          <select style="width:100%;border:1px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;outline:none;background:#fff;box-sizing:border-box">
            <option>元/吨</option><option>元/千克</option><option>美元/吨</option><option>元/立方米</option><option>元/件</option></select></div></div>
      <div style="margin-bottom:12px">
        <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">采集地点</div>
        <div style="display:flex;align-items:center;gap:8px">
          <input type="text" placeholder="自动定位或手动输入" value="上海市宝山区某钢材市场" style="flex:1;border:1px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;outline:none;box-sizing:border-box">
          <div style="width:36px;height:36px;background:var(--primary-light);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0">
            <svg width="18" height="18" fill="none" stroke="var(--primary)" stroke-width="2"><path d="M12 11c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z"/><path d="M9 2a7 7 0 017 7c0 5-7 11-7 11S2 14 2 9a7 7 0 017-7z"/></svg></div></div></div>
      <div style="margin-bottom:12px">
        <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">商品分类</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px" id="qcTags">
          <span onclick="selectQcTag(this)" style="padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;background:var(--primary);color:#fff">钢材</span>
          <span onclick="selectQcTag(this)" style="padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;background:var(--gray-100);color:var(--gray-600)">化工</span>
          <span onclick="selectQcTag(this)" style="padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;background:var(--gray-100);color:var(--gray-600)">有色金属</span>
          <span onclick="selectQcTag(this)" style="padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;background:var(--gray-100);color:var(--gray-600)">能源</span>
          <span onclick="selectQcTag(this)" style="padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;background:var(--gray-100);color:var(--gray-600)">建材</span>
          <span onclick="selectQcTag(this)" style="padding:6px 12px;border-radius:6px;font-size:12px;cursor:pointer;background:var(--gray-100);color:var(--gray-600)">其他</span></div></div>
      <div style="margin-bottom:12px">
        <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px">备注</div>
        <textarea placeholder="补充信息，如：报价来源、规格型号、含税情况等" style="width:100%;border:1px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:13px;outline:none;resize:none;height:60px;box-sizing:border-box"></textarea></div>
      <button class="btn btn-primary btn-block" onclick="alert('采集成功！数据已提交。')">提交采集</button>
    </div></div>

  <!-- 最近采集记录 -->
  <div class="section-title">最近采集</div>`;

  const records = [
    {name:'螺纹钢 HRB400 Φ20',price:'4,230',unit:'元/吨',loc:'上海宝山钢材市场',time:'今天 09:15',tag:'钢材'},
    {name:'甲醇 99.9%',price:'2,680',unit:'元/吨',loc:'张家港化工交易市场',time:'昨天 14:30',tag:'化工'},
    {name:'电解铜',price:'72,500',unit:'元/吨',loc:'无锡有色金属市场',time:'昨天 10:20',tag:'有色金属'}
  ];
  html += records.map(r =>
    `<div class="card-sm" style="display:flex;gap:10px;align-items:flex-start">
      <div style="width:36px;height:36px;border-radius:10px;background:#7C3AED15;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0">📸</div>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div style="font-size:13px;font-weight:600">${r.name}</div>
          <span style="font-size:14px;font-weight:700;color:var(--primary)">${r.price}<span style="font-size:10px;font-weight:400;color:var(--gray-400)"> ${r.unit}</span></span></div>
        <div style="display:flex;gap:6px;margin-top:4px;align-items:center">
          <span class="tag" style="background:#7C3AED15;color:#7C3AED">${r.tag}</span>
          <span style="font-size:10px;color:var(--gray-400)">${r.loc}</span></div>
        <div style="font-size:10px;color:var(--gray-400);margin-top:2px">${r.time}</div></div></div>`
  ).join('');
  html += `<div style="height:20px"></div>`;

  document.getElementById('quickCollectContent').innerHTML = html;
  showPage('page-quick-collect');
}

// 分类标签选择交互
function selectQcTag(el) {
  el.parentElement.querySelectorAll('span').forEach(s => {
    s.style.background = 'var(--gray-100)'; s.style.color = 'var(--gray-600)';
  });
  el.style.background = 'var(--primary)'; el.style.color = '#fff';
}

/* ===== 价格搜索 / 全网比价 ===== */
function showPriceSearch() {
  let html = '';

  // 搜索框
  html += `<div style="padding:12px 16px;background:#fff;border-bottom:1px solid var(--gray-200)">
    <div style="background:var(--gray-100);border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:8px">
      <svg width="16" height="16" fill="none" stroke="var(--gray-400)" stroke-width="2"><circle cx="7" cy="7" r="5.5"/><path d="M12 12l3.5 3.5"/></svg>
      <input id="priceInput" type="text" placeholder="输入商品名称，如：螺纹钢" value="螺纹钢" style="border:none;background:none;outline:none;font-size:14px;width:100%;color:var(--gray-800)">
      <div style="background:var(--primary);color:#fff;font-size:11px;padding:4px 10px;border-radius:6px;white-space:nowrap;cursor:pointer">查价格</div></div>
    <div style="display:flex;gap:6px;margin-top:8px;overflow-x:auto">
      <span style="padding:4px 10px;border-radius:6px;font-size:11px;background:var(--gray-100);color:var(--gray-600);white-space:nowrap;cursor:pointer">螺纹钢</span>
      <span style="padding:4px 10px;border-radius:6px;font-size:11px;background:var(--gray-100);color:var(--gray-600);white-space:nowrap;cursor:pointer">甲醇</span>
      <span style="padding:4px 10px;border-radius:6px;font-size:11px;background:var(--gray-100);color:var(--gray-600);white-space:nowrap;cursor:pointer">电解铜</span>
      <span style="padding:4px 10px;border-radius:6px;font-size:11px;background:var(--gray-100);color:var(--gray-600);white-space:nowrap;cursor:pointer">乙烯</span>
      <span style="padding:4px 10px;border-radius:6px;font-size:11px;background:var(--gray-100);color:var(--gray-600);white-space:nowrap;cursor:pointer">动力煤</span></div></div>`;

  // 普通用户看到的：价格区间概览
  html += `<div class="card" style="margin-top:12px;border-left:3px solid var(--primary)">
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
      <span style="font-size:16px">💰</span>
      <span style="font-size:15px;font-weight:700">螺纹钢 今日价格区间</span></div>
    <div style="display:flex;align-items:baseline;gap:4px;margin-bottom:6px">
      <span style="font-size:28px;font-weight:700;color:var(--primary)">4,050 - 4,280</span>
      <span style="font-size:13px;color:var(--gray-500)">元/吨</span></div>
    <div style="display:flex;gap:12px;font-size:12px;color:var(--gray-500)">
      <span>较昨日 <b style="color:var(--danger)">↑ 1.2%</b></span>
      <span>30日均价 4,120</span></div>
    <div style="margin-top:10px;background:var(--gray-50);border-radius:8px;padding:10px">
      <div style="font-size:11px;color:var(--gray-400);margin-bottom:6px">价格区间分布</div>
      <div style="display:flex;align-items:flex-end;gap:3px;height:40px">
        ${[15,25,40,60,80,95,70,50,35,20,10].map((h,i)=>
          `<div style="flex:1;background:${i===5?'var(--primary)':'var(--primary-light)'};height:${h}%;border-radius:2px 2px 0 0"></div>`
        ).join('')}</div>
      <div style="display:flex;justify-content:space-between;font-size:9px;color:var(--gray-400);margin-top:2px">
        <span>3,900</span><span>4,100</span><span>4,300</span></div></div></div>`;

  // 解锁提示（未订阅用户）
  html += `<div class="card" style="background:linear-gradient(135deg,#FEF3C7,#FDE68A);border:1px solid #F59E0B40">
    <div style="display:flex;align-items:center;gap:8px">
      <span style="font-size:24px">🔒</span>
      <div style="flex:1"><div style="font-size:14px;font-weight:600;color:var(--gray-800)">解锁全网比价</div>
        <div style="font-size:12px;color:var(--gray-600);margin-top:2px">订阅后可查看各平台具体报价、最低价来源和历史走势</div></div>
      <button class="btn btn-sm" style="background:#F59E0B;color:#fff;white-space:nowrap" onclick="renderPriceDetail()">立即解锁</button></div></div>`;

  // 订阅用户看到的：全网比价详情（模拟解锁后）
  html += `<div id="priceDetailArea"></div>`;

  // 相关商品
  html += `<div class="section-title">相关商品价格</div>`;
  const related = [
    {name:'热轧卷板',range:'3,980-4,150',change:'+0.8%',up:true},
    {name:'冷轧板卷',range:'4,520-4,680',change:'-0.3%',up:false},
    {name:'线材',range:'4,100-4,250',change:'+1.5%',up:true},
    {name:'中厚板',range:'4,000-4,180',change:'+0.5%',up:true}
  ];
  html += related.map(r =>
    `<div class="card-sm" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer">
      <div><div style="font-size:13px;font-weight:600">${r.name}</div>
        <div style="font-size:11px;color:var(--gray-400);margin-top:2px">今日区间</div></div>
      <div style="text-align:right"><div style="font-size:14px;font-weight:600">${r.range}<span style="font-size:10px;color:var(--gray-400)"> 元/吨</span></div>
        <div style="font-size:11px;color:${r.up?'var(--danger)':'var(--success)'};margin-top:2px">${r.change}</div></div></div>`
  ).join('');
  html += `<div style="height:20px"></div>`;

  document.getElementById('priceSearchContent').innerHTML = html;
  showPage('page-price-search');
}

/* 解锁后的全网比价详情 */
function renderPriceDetail() {
  const sources = [
    {platform:'上海钢联',price:'4,050',tag:'最低价',tagColor:'var(--danger)',time:'09:30',spec:'HRB400 Φ20 沙钢',link:true},
    {platform:'我的钢铁网',price:'4,120',tag:'',tagColor:'',time:'09:15',spec:'HRB400 Φ20 永钢',link:true},
    {platform:'找钢网',price:'4,150',tag:'',tagColor:'',time:'09:45',spec:'HRB400 Φ20 中天',link:true},
    {platform:'兰格钢铁',price:'4,180',tag:'',tagColor:'',time:'08:50',spec:'HRB400 Φ20 沙钢',link:true},
    {platform:'可信空间·钢铁节点',price:'4,200',tag:'可信数据',tagColor:'var(--primary)',time:'09:00',spec:'HRB400 Φ20 综合',link:true},
    {platform:'百川盈孚',price:'4,280',tag:'最高价',tagColor:'var(--warning)',time:'09:20',spec:'HRB400 Φ20 永钢',link:true}
  ];

  let html = `<div class="card" style="border:2px solid var(--success)">
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px">
      <div style="width:22px;height:22px;background:var(--success);border-radius:6px;display:flex;align-items:center;justify-content:center">
        <svg width="12" height="12" fill="#fff"><path d="M10 3L4.5 8.5 2 6"/></svg></div>
      <span style="font-size:14px;font-weight:600;color:var(--success)">全网比价结果</span>
      <span style="font-size:11px;color:var(--gray-400);margin-left:auto">共 ${sources.length} 个报价源</span></div>`;

  html += sources.map((s,i) =>
    `<div style="display:flex;align-items:center;padding:10px 0;${i<sources.length-1?'border-bottom:1px solid var(--gray-100)':''}">
      <div style="flex:1">
        <div style="display:flex;align-items:center;gap:6px">
          <span style="font-size:13px;font-weight:600">${s.platform}</span>
          ${s.tag?`<span style="font-size:9px;padding:1px 5px;border-radius:3px;background:${s.tagColor}15;color:${s.tagColor};font-weight:600">${s.tag}</span>`:''}</div>
        <div style="font-size:11px;color:var(--gray-400);margin-top:2px">${s.spec} · ${s.time}更新</div></div>
      <div style="text-align:right;display:flex;align-items:center;gap:8px">
        <span style="font-size:16px;font-weight:700;color:${i===0?'var(--danger)':'var(--gray-800)'}">¥${s.price}</span>
        ${s.link?`<div onclick="alert('跳转到 ${s.platform} 查看详情（原型演示）')" style="width:28px;height:28px;background:var(--primary-light);border-radius:6px;display:flex;align-items:center;justify-content:center;cursor:pointer">
          <svg width="14" height="14" fill="none" stroke="var(--primary)" stroke-width="2"><path d="M7 2h5v5M12 2L6 8M5 3H3a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1V9"/></svg></div>`:''}</div></div>`
  ).join('');

  // AI 比价分析
  html += `<div style="margin-top:12px;background:linear-gradient(135deg,#EEF2FF,#E0E7FF);border-radius:10px;padding:12px">
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
      <svg width="14" height="14" fill="var(--primary)"><path d="M7 0L8.5 4.5 13 5.2 9.5 8.2 10.4 13 7 11 3.6 13 4.5 8.2 1 5.2 5.5 4.5z"/></svg>
      <span style="font-size:12px;font-weight:600;color:var(--primary)">AI 比价分析</span></div>
    <p style="font-size:12px;color:var(--gray-600);line-height:1.6">当前螺纹钢 HRB400 Φ20 最低报价来自<b>上海钢联（沙钢）</b>，报价 ¥4,050/吨，较全网均价低 <b style="color:var(--success)">3.2%</b>。近7日该品种价格呈上行趋势，建议尽早锁价采购。</p></div></div>`;

  document.getElementById('priceDetailArea').innerHTML = html;
}
